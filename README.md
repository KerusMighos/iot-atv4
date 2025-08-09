# Sistema IoT de Monitoramento de Sensores

Este projeto implementa um sistema IoT para simulação e monitoramento de sensores ambientais em diferentes sites, utilizando arquitetura de microserviços com Docker.

## Participantes

- Filipe Ribeiro
- Antonio Salgueiro
- Adriano Vitor

## Arquitetura

O sistema é composto por 4 componentes principais:

- **Backend**: API REST em Node.js/Bun que recebe dados via MQTT e os armazena no banco
- **Frontend**: Interface web em SvelteKit para visualização dos dados
- **Mosquitto**: Broker MQTT para comunicação entre sensores e backend
- **Sensor Sites**: Simuladores de sensores que enviam dados via MQTT

## Tecnologias Utilizadas

### Backend
- **Runtime**: Bun
- **Framework**: Express.js
- **Banco de Dados**: SQLite com Kysely ORM
- **Comunicação**: MQTT
- **Validação**: Zod

### Frontend
- **Framework**: SvelteKit
- **Build Tool**: Vite
- **Visualização**: Chart.js
- **Tabelas**: DataTables

### Infraestrutura
- **Containerização**: Docker + Docker Compose
- **Message Broker**: Eclipse Mosquitto (MQTT)

## Sites Simulados

O sistema simula dois sites de monitoramento:

1. **SAJ Site** (Coordenadas: -12.966062, -39.265770)
2. **Almeida Site** (Coordenadas: -12.779373, -39.169998)

### Sensores Monitorados
- **Sensor de Temperatura**: 15-35°C (variação ±2°C)
- **Sensor de Umidade**: 30-90% (variação ±5%)
- **Sensor de Pressão**: 980-1050 hPa (variação ±10 hPa)

## Como Executar

### Pré-requisitos
- Docker
- Docker Compose

### Iniciando o Sistema

1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd atv4
```

2. Execute o Docker Compose
```bash
docker-compose up --build
```

### Serviços e Portas

- **Backend API**: http://localhost:3000
- **Frontend Web**: O processo de build do docker compose faz build e hospeda no propio servidor backend como arquivos estaticos.
- **MQTT Broker**: 
  - TCP: localhost:1883
  - WebSocket: localhost:9001

## Estrutura do Projeto

```
.
├── backend/           # API REST e consumer MQTT
├── frontend/          # Interface web SvelteKit
├── sensor-site/       # Simulador de sensores
├── mosquitto/         # Configuração do broker MQTT
└── docker-compose.yaml # Orquestração dos serviços
```

## Fluxo de Dados

1. **Sensores simulados** geram dados ambientais a cada intervalo
2. **Dados são publicados** no tópico MQTT `leitura`
3. **Backend consome** as mensagens MQTT e armazena no SQLite
4. **Frontend consulta** a API REST para exibir dados e gráficos

## API Endpoints

O backend expõe endpoints REST para:
- Consulta de leituras usando um objeto de filtro Specification através de GET querystring
- Consulta de leituras por sensor através de POST body


## Observações

- O sistema utiliza fuso horário `America/Bahia`
- Os dados são persistidos em SQLite inmemory
- Sensores simulam valores realísticos com variações graduais
- Interface web permite visualização em tempo real dos dados coletados
- O vscode pode apontar erros de import de types no projeto frontend, pois os arquivos de type são gerados e informados ao servidor de linguagem somente quando o servidor de desenvolvimento sveltekit está em execução.