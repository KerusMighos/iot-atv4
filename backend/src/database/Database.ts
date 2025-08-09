import { Kysely } from "kysely";
import type { DatabaseSchema } from "./Schemas";
import { BunSqliteDialect } from "kysely-bun-sqlite";
import { Database } from "bun:sqlite";
import * as migration001 from './migrations/001_create_leituras_table';

const database = new Kysely<DatabaseSchema>({
    dialect: new BunSqliteDialect({
        database: new Database(":memory:"),
    })
});


try {
    console.log('Inicializando banco em memória...');

    await migration001.up(database);

    console.log('Banco em memória inicializado com sucesso!');
    console.log('Tabela "leituras" criada com os seguintes índices:');
    console.log('- idx_leituras_siteName');
    console.log('- idx_leituras_sensorName');
    console.log('- idx_leituras_timestamp');
    console.log('- idx_leituras_site_sensor');
    console.log('- idx_leituras_coordenadas');

} catch (error) {
    console.error('Erro ao inicializar banco em memória:', error);
    throw error;
}

export default database;