<script lang="ts">
    import { onMount, onDestroy } from 'svelte';
    import { browser } from '$app/environment';
    import type { PageData } from './$types';
    import Chart from 'chart.js/auto';
    import 'chartjs-adapter-date-fns';

    export let data: PageData;

    let chartCanvas: HTMLCanvasElement;
    let chart: Chart | null = null;
    let intervalId: number;
    let leituras = data.leituras;
    let loading = false;
    let lastUpdate = new Date().toLocaleTimeString();

    // Função para buscar dados atualizados
    async function fetchData() {
        if (!browser) return;
        
        loading = true;
        try {
            const response = await fetch('/api/leituras', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    siteName: data.siteName,
                    sensorName: data.sensorName,
                })
            });
            
            const result = await response.json();
            if (result.success) {
                leituras = result.data;
                updateChart();
                lastUpdate = new Date().toLocaleTimeString();
            }
        } catch (error) {
            console.error('Erro ao atualizar dados:', error);
        } finally {
            loading = false;
        }
    }

    // Função para atualizar o gráfico
    function updateChart() {
        if (!chart || !leituras.length) return;

        const sortedData = [...leituras].sort((a, b) => 
            new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
        );

        chart.data.labels = sortedData.map(leitura => new Date(leitura.timestamp));
        chart.data.datasets[0].data = sortedData.map(leitura => leitura.valor);
        chart.update('none');
    }

    // Função para criar o gráfico
    function createChart() {
        if (!chartCanvas || !leituras.length) return;

        const sortedData = [...leituras].sort((a, b) => 
            new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
        );

        const unidade = leituras[0]?.unidade || '';

        chart = new Chart(chartCanvas, {
            type: 'line',
            data: {
                labels: sortedData.map(leitura => new Date(leitura.timestamp)),
                datasets: [{
                    label: `${data.sensorName} (${unidade})`,
                    data: sortedData.map(leitura => leitura.valor),
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.1,
                    pointRadius: 3,
                    pointHoverRadius: 6,
                    pointBackgroundColor: '#3b82f6',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    title: {
                        display: true,
                        text: `${data.sensorName} - ${data.siteName}`,
                        font: {
                            size: 16,
                            weight: 'bold'
                        }
                    },
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    x: {
                        type: 'time',
                        time: {
                            displayFormats: {
                                minute: 'HH:mm',
                                hour: 'HH:mm'
                            }
                        },
                        title: {
                            display: true,
                            text: 'Tempo'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: `Valor (${unidade})`
                        },
                        beginAtZero: false
                    }
                },
                elements: {
                    point: {
                        hoverRadius: 8
                    }
                }
            }
        });
    }

    onMount(() => {
        if (browser && leituras.length > 0) {
            createChart();
            
            // Configurar intervalo para atualizar a cada 5 segundos
            intervalId = setInterval(fetchData, 1000);
        }
    });

    onDestroy(() => {
        if (intervalId) {
            clearInterval(intervalId);
        }
        if (chart) {
            chart.destroy();
        }
    });

    // Recriar o gráfico quando os dados mudarem
    $: if (chart && leituras.length > 0) {
        updateChart();
    } else if (chartCanvas && leituras.length > 0 && !chart) {
        createChart();
    }
</script>

<svelte:head>
    <title>{data.sensorName} - {data.siteName}</title>
</svelte:head>

<div class="container">
    <div class="header">
        <div class="breadcrumb">
            <a href="/site" class="breadcrumb-link">Sites</a>
            <span class="breadcrumb-separator">›</span>
            <span class="breadcrumb-current">{data.siteName}</span>
            <span class="breadcrumb-separator">›</span>
            <span class="breadcrumb-current">{data.sensorName}</span>
        </div>
        
        <h1>{data.sensorName}</h1>
        <p class="site-info">Site: <strong>{data.siteName}</strong></p>
        
        <div class="status-bar">
            <div class="status-item">
                <span class="status-label">Última atualização:</span>
                <span class="status-value">{lastUpdate}</span>
            </div>
            <div class="status-item">
                <span class="status-label">Total de leituras:</span>
                <span class="status-value">{leituras.length}</span>
            </div>
            {#if loading}
                <div class="loading-indicator">
                    <div class="spinner"></div>
                    <span>Atualizando...</span>
                </div>
            {/if}
        </div>
    </div>

    <div class="chart-section">
        {#if leituras.length > 0}
            <div class="chart-container">
                <canvas bind:this={chartCanvas}></canvas>
            </div>
        {:else}
            <div class="no-data">
                <h3>Nenhum dado disponível</h3>
                <p>Não foram encontradas leituras para este sensor.</p>
            </div>
        {/if}
    </div>

    <div class="data-summary">
        {#if leituras.length > 0}
            {@const latestReading = leituras[0]}
            {@const values = leituras.map(l => l.valor)}
            {@const minValue = Math.min(...values)}
            {@const maxValue = Math.max(...values)}
            {@const avgValue = values.reduce((a, b) => a + b, 0) / values.length}
            
            <h3>Resumo dos Dados</h3>
            <div class="summary-grid">
                <div class="summary-card">
                    <span class="summary-label">Valor Atual</span>
                    <span class="summary-value">{latestReading.valor} {latestReading.unidade}</span>
                </div>
                <div class="summary-card">
                    <span class="summary-label">Mínimo</span>
                    <span class="summary-value">{minValue.toFixed(2)} {latestReading.unidade}</span>
                </div>
                <div class="summary-card">
                    <span class="summary-label">Máximo</span>
                    <span class="summary-value">{maxValue.toFixed(2)} {latestReading.unidade}</span>
                </div>
                <div class="summary-card">
                    <span class="summary-label">Média</span>
                    <span class="summary-value">{avgValue.toFixed(2)} {latestReading.unidade}</span>
                </div>
            </div>
        {/if}
    </div>
</div>

<style>
    .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem;
    }

    .header {
        margin-bottom: 2rem;
    }

    .breadcrumb {
        margin-bottom: 1rem;
        font-size: 0.875rem;
    }

    .breadcrumb-link {
        color: #3b82f6;
        text-decoration: none;
    }

    .breadcrumb-link:hover {
        text-decoration: underline;
    }

    .breadcrumb-separator {
        margin: 0 0.5rem;
        color: #6b7280;
    }

    .breadcrumb-current {
        color: #374151;
        font-weight: 500;
    }

    h1 {
        color: #1f2937;
        font-size: 2.5rem;
        margin: 0;
        font-weight: 700;
    }

    .site-info {
        color: #6b7280;
        font-size: 1.1rem;
        margin: 0.5rem 0 0 0;
    }

    .status-bar {
        display: flex;
        flex-wrap: wrap;
        gap: 2rem;
        align-items: center;
        margin-top: 1.5rem;
        padding: 1rem;
        background: #f8fafc;
        border-radius: 8px;
        border: 1px solid #e2e8f0;
    }

    .status-item {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
    }

    .status-label {
        font-size: 0.75rem;
        color: #64748b;
        text-transform: uppercase;
        font-weight: 500;
        letter-spacing: 0.05em;
    }

    .status-value {
        font-size: 0.875rem;
        color: #1e293b;
        font-weight: 600;
    }

    .loading-indicator {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: #3b82f6;
        font-size: 0.875rem;
    }

    .spinner {
        width: 16px;
        height: 16px;
        border: 2px solid #e5e7eb;
        border-top: 2px solid #3b82f6;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }

    .chart-section {
        margin-bottom: 2rem;
    }

    .chart-container {
        background: white;
        border: 1px solid #e5e7eb;
        border-radius: 12px;
        padding: 1.5rem;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        height: 400px;
    }

    .no-data {
        text-align: center;
        padding: 4rem 2rem;
        background: white;
        border: 1px solid #e5e7eb;
        border-radius: 12px;
        color: #6b7280;
    }

    .no-data h3 {
        margin: 0 0 0.5rem 0;
        color: #374151;
    }

    .data-summary h3 {
        color: #1f2937;
        margin-bottom: 1rem;
        font-size: 1.25rem;
    }

    .summary-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
    }

    .summary-card {
        background: white;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        padding: 1.5rem;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    .summary-label {
        font-size: 0.875rem;
        color: #6b7280;
        font-weight: 500;
    }

    .summary-value {
        font-size: 1.5rem;
        color: #1f2937;
        font-weight: 700;
    }

    @media (max-width: 768px) {
        .container {
            padding: 1rem;
        }

        h1 {
            font-size: 2rem;
        }

        .status-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
        }

        .chart-container {
            height: 300px;
            padding: 1rem;
        }

        .summary-grid {
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        }

        .summary-card {
            padding: 1rem;
        }
    }
</style>
