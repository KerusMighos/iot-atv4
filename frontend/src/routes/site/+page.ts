import type { PageLoad } from './$types';

// Desabilitar prerender para esta rota pois depende de dados da API
export const prerender = false;

export const load: PageLoad = async ({ fetch }) => {
    try {
        // Assumindo que existe uma API para buscar sites e sensores
        const response = await fetch('/api/site');

        const site_sensor = await response.json();

        console.log(JSON.stringify(site_sensor, null, 2));

        return {
            site_sensor
        };
    } catch (error) {
        console.error('Erro ao carregar sites:', error);
        return {
            site_sensor: []
        };
    }
};