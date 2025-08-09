<script lang="ts">
    import type { PageData } from "./$types";

    export let data: PageData;

    $: sites = data.site_sensor.data || [];    

</script>

<svelte:head>
    <title>Sites e Sensores</title>
</svelte:head>

<div class="container">
    <h1>Sites e Sensores IoT</h1>

    {#if sites.length === 0}
        <p class="no-data">Nenhum site encontrado.</p>
    {:else}
        <div class="sites-grid">
            {#each sites as site}
                <div class="site-card">
                    <div class="site-header">
                        <h2 class="site-name">{site.siteName}</h2>
                        <div class="site-coordinates">
                            <span class="coordinate">
                                <strong>Lat:</strong> {site.latitude.toFixed(6)}
                            </span>
                            <span class="coordinate">
                                <strong>Lng:</strong> {site.longitude.toFixed(6)}
                            </span>
                        </div>
                    </div>

                    {#if site.sensores && site.sensores.length > 0}
                        <div class="sensors-section">
                            <h3>Sensores ({site.sensores.length})</h3>
                            <div class="sensors-list">
                                {#each site.sensores as sensor}
                                    <div class="sensor-item">
                                        <div class="sensor-info">
                                            <span class="sensor-name">{sensor.sensorName}</span>
                                            <span class="sensor-unit">{sensor.unidade}</span>
                                        </div>
                                        <a
                                            href="/site/{encodeURIComponent(site.siteName)}/{encodeURIComponent(sensor.sensorName)}"
                                            class="sensor-link"
                                        >
                                            Ver Dados
                                        </a>
                                    </div>
                                {/each}
                            </div>
                        </div>
                    {:else}
                        <p class="no-sensors">Nenhum sensor disponível</p>
                    {/if}
                </div>
            {/each}
        </div>
    {/if}
</div><style>
    .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem;
    }

    h1 {
        text-align: center;
        color: #333;
        margin-bottom: 2rem;
        font-size: 2.5rem;
    }

    .sites-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
        gap: 2rem;
    }

    .site-card {
        background: white;
        border: 1px solid #e5e7eb;
        border-radius: 12px;
        padding: 1.5rem;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        transition: transform 0.2s, box-shadow 0.2s;
    }

    .site-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .site-header {
        border-bottom: 2px solid #f3f4f6;
        padding-bottom: 1rem;
        margin-bottom: 1.5rem;
    }

    .site-name {
        color: #1f2937;
        margin: 0 0 0.5rem 0;
        font-size: 1.5rem;
        font-weight: 600;
    }

    .site-coordinates {
        display: flex;
        gap: 1rem;
        font-size: 0.875rem;
        color: #6b7280;
    }

    .coordinate strong {
        color: #374151;
    }

    .sensors-section h3 {
        color: #374151;
        margin: 0 0 1rem 0;
        font-size: 1.1rem;
        font-weight: 500;
    }

    .sensors-list {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
    }

    .sensor-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.75rem;
        background: #f9fafb;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        transition: background-color 0.2s;
    }

    .sensor-item:hover {
        background: #f3f4f6;
    }

    .sensor-info {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
    }

    .sensor-name {
        font-weight: 500;
        color: #1f2937;
        font-size: 0.95rem;
    }

    .sensor-unit {
        font-size: 0.8rem;
        color: #6b7280;
        font-family: 'Courier New', monospace;
        background: #e5e7eb;
        padding: 0.125rem 0.5rem;
        border-radius: 4px;
        align-self: flex-start;
    }

    .sensor-link {
        display: inline-block;
        background: #3b82f6;
        color: white;
        text-decoration: none;
        padding: 0.5rem 1rem;
        border-radius: 6px;
        font-size: 0.875rem;
        font-weight: 500;
        transition: all 0.2s;
        white-space: nowrap;
    }

    .sensor-link:hover {
        background: #2563eb;
        transform: translateY(-1px);
        box-shadow: 0 2px 4px rgba(59, 130, 246, 0.3);
    }

    .no-data,
    .no-sensors {
        text-align: center;
        color: #6b7280;
        font-style: italic;
        padding: 2rem;
        background: #f9fafb;
        border-radius: 8px;
        border: 1px solid #e5e7eb;
    }

    .no-data {
        background: white;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    @media (max-width: 768px) {
        .container {
            padding: 1rem;
        }

        h1 {
            font-size: 2rem;
            margin-bottom: 1.5rem;
        }

        .sites-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
        }

        .site-card {
            padding: 1rem;
        }

        .site-coordinates {
            flex-direction: column;
            gap: 0.5rem;
        }

        .sensor-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
        }

        .sensor-link {
            align-self: stretch;
            text-align: center;
        }
    }

    @media (max-width: 480px) {
        .site-name {
            font-size: 1.25rem;
        }
        
        .sensor-item {
            padding: 0.5rem;
        }
    }
</style>
