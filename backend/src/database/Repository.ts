

import database from "./Database";
import type { LeituraSensor, SiteView, SensorView } from "./Schemas";
import type { Insertable, Selectable, Updateable } from "kysely";
import type { SpecificationType } from "../schemas/ZodSchemas";

export interface Repository {
    inserirLeitura(leitura: Insertable<LeituraSensor>): Promise<number>;
    
    inserirVariasLeituras(leituras: Insertable<LeituraSensor>[]): Promise<number[]>;

    buscarPorSpecification(specification: SpecificationType): Promise<Selectable<LeituraSensor>[]>;
        
    listarSites(): Promise<SiteView[]>;

    loadLeiturasForChart(siteName: string, sensorName: string): Promise<Selectable<LeituraSensor>[]>;
}

// Implementação do repositório
export const repository: Repository = {
    async inserirLeitura(leitura: Insertable<LeituraSensor>): Promise<number> {
        const result = await database
            .insertInto('leituras')
            .values(leitura)
            .returning('id')
            .executeTakeFirstOrThrow();
        return result.id;
    },

    async inserirVariasLeituras(leituras: Insertable<LeituraSensor>[]): Promise<number[]> {
        if (leituras.length === 0) {
            return [];
        }

        const result = await database
            .insertInto('leituras')
            .values(leituras)
            .returning('id')
            .execute();
        
        return result.map(row => row.id);
    },

    async buscarPorSpecification(specification: SpecificationType): Promise<Selectable<LeituraSensor>[]> {
        let query = database
            .selectFrom('leituras')
            .selectAll();

        // Aplicar filtros de siteName se especificado
        if (specification.siteName && specification.siteName.length > 0) {
            query = query.where('siteName', 'in', specification.siteName);
        }

        // Aplicar filtros de sensorName se especificado
        if (specification.sensorName && specification.sensorName.length > 0) {
            query = query.where('sensorName', 'in', specification.sensorName);
        }

        // Aplicar filtro de data início se especificado
        if (specification.dataInicio) {
            query = query.where('timestamp', '>=', specification.dataInicio.toISOString());
        }

        // Aplicar filtro de data fim se especificado
        if (specification.dataFim) {
            query = query.where('timestamp', '<=', specification.dataFim.toISOString());
        }

        // Ordenar por timestamp descendente
        query = query.orderBy('timestamp', 'desc');

        // Aplicar limite se especificado
        if (specification.limite && specification.limite > 0) {
            query = query.limit(specification.limite);
        }

        return await query.execute();
    },

    async listarSites(): Promise<SiteView[]> {
        const result = await database
            .selectFrom('leituras')
            .select(['siteName', 'latitude', 'longitude', 'sensorName', 'unidade'])
            .distinct()
            .orderBy('siteName', 'asc')
            .orderBy('sensorName', 'asc')
            .execute();

        // Agrupar sensores por site
        const sitesMap = new Map<string, SiteView>();
        
        for (const row of result) {
            if (!sitesMap.has(row.siteName)) {
                sitesMap.set(row.siteName, {
                    siteName: row.siteName,
                    latitude: row.latitude,
                    longitude: row.longitude,
                    sensores: []
                });
            }
            
            const site = sitesMap.get(row.siteName)!;
            
            // Verificar se o sensor já foi adicionado ao site
            const sensorExists = site.sensores.some(s => s.sensorName === row.sensorName);
            if (!sensorExists) {
                site.sensores.push({
                    sensorName: row.sensorName,
                    unidade: row.unidade
                });
            }
        }

        return Array.from(sitesMap.values());
    },

    async loadLeiturasForChart(siteName: string, sensorName: string): Promise<Selectable<LeituraSensor>[]> {
        return await database
            .selectFrom('leituras')
            .selectAll()
            .where('siteName', '=', siteName)
            .where('sensorName', '=', sensorName)
            .orderBy('timestamp', 'desc')
            .limit(100)
            .execute();
    }

};

