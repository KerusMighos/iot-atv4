<main class="container">
	<h1>Sistema IoT de Monitoramento de Sensores</h1>
	
	<p>Este projeto implementa um sistema IoT para simulação e monitoramento de sensores ambientais em diferentes sites, utilizando arquitetura de microserviços com Docker.</p>

	<section>
		<h2>Participantes</h2>
		<ul>
			<li>Filipe Ribeiro</li>
			<li>Antonio Salgueiro</li>
			<li>Adriano Vitor</li>
		</ul>
	</section>

	<section>
		<h2>Arquitetura</h2>
		<p>O sistema é composto por 4 componentes principais:</p>
		<ul>
			<li><strong>Backend</strong>: API REST em Node.js/Bun que recebe dados via MQTT e os armazena no banco</li>
			<li><strong>Frontend</strong>: Interface web em SvelteKit para visualização dos dados</li>
			<li><strong>Mosquitto</strong>: Broker MQTT para comunicação entre sensores e backend</li>
			<li><strong>Sensor Sites</strong>: Simuladores de sensores que enviam dados via MQTT</li>
		</ul>
	</section>

	<section>
		<h2>Tecnologias Utilizadas</h2>
		
		<h3>Backend</h3>
		<ul>
			<li><strong>Runtime</strong>: Bun</li>
			<li><strong>Framework</strong>: Express.js</li>
			<li><strong>Banco de Dados</strong>: SQLite com Kysely ORM</li>
			<li><strong>Comunicação</strong>: MQTT</li>
			<li><strong>Validação</strong>: Zod</li>
		</ul>

		<h3>Frontend</h3>
		<ul>
			<li><strong>Framework</strong>: SvelteKit</li>
			<li><strong>Build Tool</strong>: Vite</li>
			<li><strong>Visualização</strong>: Chart.js</li>
			<li><strong>Tabelas</strong>: DataTables</li>
		</ul>

		<h3>Infraestrutura</h3>
		<ul>
			<li><strong>Containerização</strong>: Docker + Docker Compose</li>
			<li><strong>Message Broker</strong>: Eclipse Mosquitto (MQTT)</li>
		</ul>
	</section>

	<section>
		<h2>Sites Simulados</h2>
		<p>O sistema simula dois sites de monitoramento:</p>
		<ol>
			<li><strong>SAJ Site</strong> (Coordenadas: -12.966062, -39.265770)</li>
			<li><strong>Almeida Site</strong> (Coordenadas: -12.779373, -39.169998)</li>
		</ol>

		<h3>Sensores Monitorados</h3>
		<ul>
			<li><strong>Sensor de Temperatura</strong>: 15-35°C (variação ±2°C)</li>
			<li><strong>Sensor de Umidade</strong>: 30-90% (variação ±5%)</li>
			<li><strong>Sensor de Pressão</strong>: 980-1050 hPa (variação ±10 hPa)</li>
		</ul>
	</section>

	<section>
		<h2>Como Executar</h2>
		
		<h3>Pré-requisitos</h3>
		<ul>
			<li>Docker</li>
			<li>Docker Compose</li>
		</ul>

		<h3>Iniciando o Sistema</h3>
		<ol>
			<li>Clone o repositório
				<pre><code>git clone &lt;url-do-repositorio&gt;
cd atv4</code></pre>
			</li>
			<li>Execute o Docker Compose
				<pre><code>docker-compose up --build</code></pre>
			</li>
		</ol>

		<h3>Serviços e Portas</h3>
		<ul>
			<li><strong>Backend API</strong>: <a href="http://localhost:3000" target="_blank">http://localhost:3000</a></li>
			<li><strong>Frontend Web</strong>: O processo de build do docker compose faz build e hospeda no próprio servidor backend como arquivos estáticos.</li>
			<li><strong>MQTT Broker</strong>:
				<ul>
					<li>TCP: localhost:1883</li>
					<li>WebSocket: localhost:9001</li>
				</ul>
			</li>
		</ul>
	</section>

	<section>
		<h2>Estrutura do Projeto</h2>
		<pre><code>.
├── backend/           # API REST e consumer MQTT
├── frontend/          # Interface web SvelteKit
├── sensor-site/       # Simulador de sensores
├── mosquitto/         # Configuração do broker MQTT
└── docker-compose.yaml # Orquestração dos serviços</code></pre>
	</section>

	<section>
		<h2>Fluxo de Dados</h2>
		<ol>
			<li><strong>Sensores simulados</strong> geram dados ambientais a cada intervalo</li>
			<li><strong>Dados são publicados</strong> no tópico MQTT <code>leitura</code></li>
			<li><strong>Backend consome</strong> as mensagens MQTT e armazena no SQLite</li>
			<li><strong>Frontend consulta</strong> a API REST para exibir dados e gráficos</li>
		</ol>
	</section>

	<section>
		<h2>API Endpoints</h2>
		<p>O backend expõe endpoints REST para:</p>
		<ul>
			<li>Consulta de leituras usando um objeto de filtro Specification através de GET querystring</li>
			<li>Consulta de leituras por sensor através de POST body</li>
		</ul>
	</section>

	<nav class="navigation">
		<h2>Navegação</h2>
		<ul>
			<li><a href="/leituras">Ver Leituras dos Sensores</a></li>
			<li><a href="/site">Explorar Sites</a></li>
		</ul>
	</nav>
</main>

<style>
	.container {
		max-width: 800px;
		margin: 0 auto;
		padding: 2rem;
		font-family: system-ui, -apple-system, sans-serif;
		line-height: 1.6;
	}

	h1 {
		color: #2c3e50;
		border-bottom: 3px solid #3498db;
		padding-bottom: 0.5rem;
		margin-bottom: 2rem;
	}

	h2 {
		color: #34495e;
		margin-top: 2rem;
		margin-bottom: 1rem;
	}

	h3 {
		color: #7f8c8d;
		margin-top: 1.5rem;
		margin-bottom: 0.5rem;
	}

	section {
		margin-bottom: 2rem;
	}

	ul, ol {
		margin-bottom: 1rem;
	}

	li {
		margin-bottom: 0.5rem;
	}

	pre {
		background-color: #f8f9fa;
		border: 1px solid #e9ecef;
		border-radius: 4px;
		padding: 1rem;
		overflow-x: auto;
		margin: 1rem 0;
	}

	code {
		background-color: #f8f9fa;
		padding: 0.2rem 0.4rem;
		border-radius: 3px;
		font-family: 'Courier New', monospace;
		font-size: 0.9em;
	}

	pre code {
		background-color: transparent;
		padding: 0;
	}

	a {
		color: #3498db;
		text-decoration: none;
	}

	a:hover {
		text-decoration: underline;
	}

	.navigation {
		background-color: #ecf0f1;
		padding: 1.5rem;
		border-radius: 8px;
		margin-top: 2rem;
	}

	.navigation h2 {
		margin-top: 0;
		color: #2c3e50;
	}

	.navigation ul {
		list-style: none;
		padding: 0;
	}

	.navigation li {
		margin-bottom: 0.5rem;
	}

	.navigation a {
		display: inline-block;
		padding: 0.5rem 1rem;
		background-color: #3498db;
		color: white;
		border-radius: 4px;
		text-decoration: none;
		transition: background-color 0.3s;
	}

	.navigation a:hover {
		background-color: #2980b9;
		text-decoration: none;
	}
</style>
