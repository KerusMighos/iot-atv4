import type { PageLoad } from './$types';

// Desabilitar prerender para esta rota pois depende de dados da API
export const prerender = false;

// Interface para os dados de resposta da API
interface LeituraSensor {
	id: number;
	siteName: string;
	longitude: number;
	latitude: number;
	sensorName: string;
	unidade: string;
	valor: number;
	timestamp: string;
}

interface ApiResponse {
	success: boolean;
	data: LeituraSensor[];
	count: number;
	specification?: any;
}

export const load: PageLoad = async ({ url, fetch }) => {

	const searchParams = url.searchParams;
	
	const params = new URLSearchParams();
	
	const siteName = searchParams.get('siteName');
	const sensorName = searchParams.get('sensorName');
	const dataInicio = searchParams.get('dataInicio');
	const dataFim = searchParams.get('dataFim');
	const limite = searchParams.get('limite');
	
	if (siteName?.trim()) {
		params.append('siteName', siteName.trim());
	}
	if (sensorName?.trim()) {
		params.append('sensorName', sensorName.trim());
	}
	if (dataInicio?.trim()) {
		params.append('dataInicio', dataInicio.trim());
	}
	if (dataFim?.trim()) {
		params.append('dataFim', dataFim.trim());
	}
	if (limite?.trim()) {
		params.append('limite', limite.trim());
	}

	try {
		// Fazer requisição para a API
		const response = await fetch(`/api/leituras?${params.toString()}`);
		
		if (!response.ok) {
			throw new Error(`Erro HTTP: ${response.status}`);
		}

		const data: ApiResponse = await response.json();
		
		if (data.success) {
			return {
				leituras: data.data,
				totalCount: data.count,
				error: null,
				formData: {
					siteName: siteName || '',
					sensorName: sensorName || '',
					dataInicio: dataInicio || '',
					dataFim: dataFim || '',
					limite: limite || ''
				}
			};
		} else {
			throw new Error('Erro na resposta da API');
		}

	} catch (err) {
		const errorMessage = err instanceof Error ? err.message : 'Erro desconhecido';
		
		return {
			leituras: [],
			totalCount: 0,
			error: errorMessage,
			formData: {
				siteName: siteName || '',
				sensorName: sensorName || '',
				dataInicio: dataInicio || '',
				dataFim: dataFim || '',
				limite: limite || ''
			}
		};
	}
};
