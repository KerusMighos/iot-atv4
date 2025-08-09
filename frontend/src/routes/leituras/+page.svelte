

<script lang="ts">
	import { goto } from '$app/navigation';
	import type { PageData } from './$types';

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

	// Receber dados do load function
	export let data: PageData;

	// Estado do formulário - inicializado com dados da URL
	let formData = data.formData;

	// Função para formatar data
	function formatarData(timestamp: string): string {
		return new Date(timestamp).toLocaleString('pt-BR');
	}

	// Função para formatar coordenadas
	function formatarCoordenada(valor: number): string {
		return valor.toFixed(6);
	}

	// Função para fazer a pesquisa (apenas navega para nova URL)
	async function pesquisar() {
		// Construir query string
		const params = new URLSearchParams();
		
		if (formData.siteName.trim()) {
			params.append('siteName', formData.siteName.trim());
		}
		if (formData.sensorName.trim()) {
			params.append('sensorName', formData.sensorName.trim());
		}
		if (formData.dataInicio.trim()) {
			params.append('dataInicio', formData.dataInicio.trim());
		}
		if (formData.dataFim.trim()) {
			params.append('dataFim', formData.dataFim.trim());
		}
		if (formData.limite.trim()) {
			params.append('limite', formData.limite.trim());
		}

		// Navegar para nova URL - isso automaticamente reexecuta o load function
		const newUrl = `/leituras?${params.toString()}`;
		await goto(newUrl);
	}

	// Função para limpar filtros
	function limparFiltros() {
		formData = {
			siteName: '',
			sensorName: '',
			dataInicio: '',
			dataFim: '',
			limite: ''
		};
		goto('/pesquisa');
	}

	// Reagir a mudanças nos dados carregados
	$: {
		formData = data.formData;
	}
</script>

<div class="container">
	<h1>Pesquisa de Leituras de Sensores</h1>

	<!-- Formulário de Filtros -->
	<div class="filtros-card">
		<h2>Filtros de Pesquisa</h2>
		
		<form on:submit|preventDefault={pesquisar} class="filtros-form">
			<div class="form-row">
				<div class="form-group">
					<label for="siteName">Nome do Site:</label>
					<input
						id="siteName"
						type="text"
						bind:value={formData.siteName}
						placeholder="Ex: Site A"
					/>
				</div>

				<div class="form-group">
					<label for="sensorName">Nome do Sensor:</label>
					<input
						id="sensorName"
						type="text"
						bind:value={formData.sensorName}
						placeholder="Ex: Temperature Sensor"
					/>
				</div>
			</div>

			<div class="form-row">
				<div class="form-group">
					<label for="dataInicio">Data Início:</label>
					<input
						id="dataInicio"
						type="datetime-local"
						bind:value={formData.dataInicio}
					/>
				</div>

				<div class="form-group">
					<label for="dataFim">Data Fim:</label>
					<input
						id="dataFim"
						type="datetime-local"
						bind:value={formData.dataFim}
					/>
				</div>
			</div>

			<div class="form-row">
				<div class="form-group">
					<label for="limite">Limite de Resultados:</label>
					<input
						id="limite"
						type="number"
						min="1"
						max="1000"
						bind:value={formData.limite}
						placeholder="Ex: 100"
					/>
				</div>
			</div>

			<div class="form-actions">
				<button type="submit" class="btn-primary">
					Pesquisar
				</button>
				<button type="button" class="btn-secondary" on:click={limparFiltros}>
					Limpar Filtros
				</button>
			</div>
		</form>
	</div>

	<!-- Resultados -->
	<div class="resultados-section">
		{#if data.error}
			<div class="error-message">
				<strong>Erro:</strong> {data.error}
			</div>
		{/if}

		{#if data.leituras.length > 0}
			<div class="resultados-info">
				<h3>Resultados da Pesquisa</h3>
				<p>Encontradas <strong>{data.totalCount}</strong> leituras</p>
			</div>

			<div class="table-container">
				<table class="tabela-leituras">
					<thead>
						<tr>
							<th>Site</th>
							<th>Sensor</th>
							<th>Valor</th>
							<th>Unidade</th>
							<th>Data/Hora</th>
							<th>Longitude</th>
							<th>Latitude</th>
						</tr>
					</thead>
					<tbody>
						{#each data.leituras as leitura}
							<tr>
								<td>{leitura.siteName}</td>
								<td>{leitura.sensorName}</td>
								<td class="valor">{leitura.valor}</td>
								<td>{leitura.unidade}</td>
								<td>{formatarData(leitura.timestamp)}</td>
								<td class="coordenada">{formatarCoordenada(leitura.longitude)}</td>
								<td class="coordenada">{formatarCoordenada(leitura.latitude)}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{/if}

		{#if !data.error && data.leituras.length === 0 && (data.formData.siteName || data.formData.sensorName || data.formData.dataInicio || data.formData.dataFim || data.formData.limite)}
			<div class="no-results">
				Nenhuma leitura encontrada com os filtros aplicados.
			</div>
		{/if}
	</div>
</div>

<style>
	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 20px;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
	}

	h1 {
		color: #333;
		text-align: center;
		margin-bottom: 30px;
		font-size: 2rem;
	}

	.filtros-card {
		background: white;
		border-radius: 12px;
		padding: 24px;
		margin-bottom: 30px;
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
		border: 1px solid #e5e5e5;
	}

	.filtros-card h2 {
		margin: 0 0 20px 0;
		color: #555;
		font-size: 1.5rem;
		border-bottom: 2px solid #007bff;
		padding-bottom: 8px;
	}

	.filtros-form {
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	.form-row {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 20px;
	}

	.form-group {
		display: flex;
		flex-direction: column;
	}

	.form-group label {
		font-weight: 500;
		margin-bottom: 6px;
		color: #333;
		font-size: 0.9rem;
	}

	.form-group input {
		padding: 10px 12px;
		border: 2px solid #ddd;
		border-radius: 6px;
		font-size: 14px;
		transition: border-color 0.3s ease;
	}

	.form-group input:focus {
		outline: none;
		border-color: #007bff;
		box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
	}

	.form-actions {
		display: flex;
		gap: 12px;
		justify-content: flex-start;
		flex-wrap: wrap;
	}

	.btn-primary,
	.btn-secondary {
		padding: 12px 24px;
		border: none;
		border-radius: 6px;
		font-size: 14px;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.3s ease;
		min-width: 120px;
	}

	.btn-primary {
		background-color: #007bff;
		color: white;
	}

	.btn-primary:hover:not(:disabled) {
		background-color: #0056b3;
		transform: translateY(-1px);
	}

	.btn-primary:disabled {
		background-color: #6c757d;
		cursor: not-allowed;
	}

	.btn-secondary {
		background-color: #6c757d;
		color: white;
	}

	.btn-secondary:hover {
		background-color: #545b62;
		transform: translateY(-1px);
	}

	.resultados-section {
		background: white;
		border-radius: 12px;
		padding: 24px;
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
		border: 1px solid #e5e5e5;
	}

	.resultados-info {
		margin-bottom: 20px;
		padding: 16px;
		background-color: #e7f3ff;
		border-left: 4px solid #007bff;
		border-radius: 4px;
	}

	.resultados-info h3 {
		margin: 0 0 8px 0;
		color: #333;
		font-size: 1.3rem;
	}

	.resultados-info p {
		margin: 0;
		color: #666;
	}

	.table-container {
		border-radius: 8px;
		overflow: hidden;
		border: 1px solid #ddd;
		overflow-x: auto;
	}

	.tabela-leituras {
		width: 100%;
		border-collapse: collapse;
		font-size: 14px;
		background: white;
	}

	.tabela-leituras th {
		background-color: #f8f9fa;
		font-weight: 600;
		padding: 12px 8px;
		text-align: left;
		border-bottom: 2px solid #dee2e6;
		position: sticky;
		top: 0;
		z-index: 10;
	}

	.tabela-leituras td {
		padding: 10px 8px;
		border-bottom: 1px solid #dee2e6;
		vertical-align: middle;
	}

	.tabela-leituras tr:hover {
		background-color: #f8f9fa;
	}

	.tabela-leituras tr:nth-child(even) {
		background-color: #fdfdfd;
	}

	.tabela-leituras tr:nth-child(even):hover {
		background-color: #f8f9fa;
	}

	.valor {
		text-align: right;
		font-weight: 500;
	}

	.coordenada {
		text-align: right;
		font-family: monospace;
		font-size: 12px;
	}

	.error-message {
		background-color: #f8d7da;
		color: #721c24;
		padding: 16px;
		border-radius: 6px;
		border: 1px solid #f5c6cb;
		margin-bottom: 20px;
	}

	.no-results {
		text-align: center;
		padding: 40px;
		color: #666;
		font-size: 1.1rem;
		background-color: #f8f9fa;
		border-radius: 6px;
		border: 1px solid #dee2e6;
	}

	/* Responsivo */
	@media (max-width: 768px) {
		.container {
			padding: 10px;
		}

		.form-row {
			grid-template-columns: 1fr;
		}

		.form-actions {
			justify-content: stretch;
		}

		.btn-primary,
		.btn-secondary {
			flex: 1;
		}

		h1 {
			font-size: 1.5rem;
		}

		.table-container {
			font-size: 12px;
		}

		.tabela-leituras th,
		.tabela-leituras td {
			padding: 8px 4px;
		}
	}
</style>