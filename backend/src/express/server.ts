import express from 'express';
import type { Request, Response } from 'express';
import { repository } from '../database/Repository';
import { SpecificationSchema } from '../schemas/ZodSchemas';
import path from 'path';
import { ZodError } from 'zod';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsing JSON
app.use(express.json());

// Endpoint para buscar por especificação
app.get('/api/leituras', async (req: Request, res: Response) => {
    try {

        // Validar query parameters usando Zod
        const specification = SpecificationSchema.parse(req.query);

        // Buscar dados usando o repository
        const leituras = await repository.buscarPorSpecification(specification);

        // Resposta validada
        const response = {
            success: true as const,
            data: leituras,
            count: leituras.length,
            specification: specification
        };

        res.json(response);

    } catch (error) {
        console.error('Erro ao buscar leituras:', error);

        // Tratamento específico para erros de validação Zod
        if (error instanceof ZodError) {
            const errorResponse = {
                success: false as const,
                error: 'Parâmetros de consulta inválidos',
                message: error.issues.map(issue => `${issue.path.join('.')}: ${issue.message}`).join(', ')
            };
            return res.status(400).json(errorResponse);
        }

        // Outros erros
        const errorResponse = {
            success: false as const,
            error: 'Erro interno do servidor',
            message: error instanceof Error ? error.message : 'Erro desconhecido'
        };
        res.status(500).json(errorResponse);
    }
});

// Endpoint POST para buscar leituras para gráfico
app.post('/api/leituras', async (req: Request, res: Response) => {
    try {
        const { siteName, sensorName } = req.body;

        // Validar parâmetros obrigatórios
        if (!siteName || !sensorName) {
            const errorResponse = {
                success: false as const,
                error: 'Parâmetros obrigatórios ausentes',
                message: 'siteName e sensorName são obrigatórios'
            };
            return res.status(400).json(errorResponse);
        }

        // Buscar dados usando o método específico do repository
        const leituras = await repository.loadLeiturasForChart(siteName, sensorName);

        // Resposta validada
        const response = {
            success: true as const,
            data: leituras,
            count: leituras.length
        };

        res.json(response);

    } catch (error) {
        console.error('Erro ao carregar leituras para gráfico:', error);

        const errorResponse = {
            success: false as const,
            error: 'Erro interno do servidor',
            message: error instanceof Error ? error.message : 'Erro desconhecido'
        };
        res.status(500).json(errorResponse);
    }
});

// Endpoint para listar sensores
app.get('/api/site', async (req: Request, res: Response) => {
    try {
        const sites = await repository.listarSites();

        // Resposta validada
        const response = {
            success: true as const,
            data: sites,
            count: sites.length
        };

        res.json(response);

    } catch (error) {
        console.error('Erro ao listar sensores:', error);

        const errorResponse = {
            success: false as const,
            error: 'Erro interno do servidor',
            message: error instanceof Error ? error.message : 'Erro desconhecido'
        };
        res.status(500).json(errorResponse);
    }
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, 'public')));

app.get('/{*any}', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Iniciar servidor
export function startServer(): Promise<void> {
    return new Promise((resolve) => {
        app.listen(PORT, () => {
            console.log(`🌐 Servidor Express rodando na porta ${PORT}`);
            console.log(`📡 Endpoints disponíveis:`);
            console.log(`   GET /api/leituras - Buscar leituras por especificação (query params)`);
            console.log(`   POST /api/leituras - Carregar leituras para gráfico (siteName, sensorName)`);
            console.log(`   GET /api/site - Listar sites e sensores`);
            resolve();
        });
    });
}

export { app };
