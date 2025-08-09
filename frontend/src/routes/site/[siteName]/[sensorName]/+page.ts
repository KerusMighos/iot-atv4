import type { PageLoad } from './$types';

// Desabilitar prerender para esta rota dinâmica pois depende de dados da API
export const prerender = false;

export const load: PageLoad = async ({ params, fetch }) => {
    const { siteName, sensorName } = params;
    
    try {
        // Buscar as últimas 50 leituras do sensor específico
        const response = await fetch('/api/leituras', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                siteName: siteName,
                sensorName: sensorName,
            })
        });
        
        const result = await response.json();
        
        return {
            siteName: decodeURIComponent(siteName),
            sensorName: decodeURIComponent(sensorName),
            leituras: result.data || [],
            success: result.success || false
        };
    } catch (error) {
        console.error('Erro ao carregar leituras:', error);
        return {
            siteName: decodeURIComponent(siteName),
            sensorName: decodeURIComponent(sensorName),
            leituras: [],
            success: false
        };
    }
};
