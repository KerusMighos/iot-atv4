import { connect } from 'mqtt';
import { repository } from './database/Repository';
import { startServer } from './express/server';
import database from './database/Database';

// Iniciar servidor Express
await startServer();

// Conectar ao MQTT
const client = connect('mqtt://mosquitto:1883', {
    clientId: `backend-${Date.now()}`,
});

client.on('connect', () => {
    console.log('✅ Conectado ao broker MQTT');
    
    // Subscrever ao tópico
    client.subscribe('leitura', { qos: 1 }, (err) => {
        if (err) {
            console.error('❌ Erro ao subscrever:', err);
        } else {
            console.log('📡 Subscrito no tópico: leitura');
        }
    });
});

client.on('message', async (topic, message) => {
    try {
        const messageStr = message.toString();
        const data = JSON.parse(messageStr);

        console.log(`📨 Mensagem recebida do site: ${data.siteName}`);
        
        // Converter formato do sensor-site para o banco
        const leituras = data.leituraSensores.map((sensor: any) => ({
            siteName: data.siteName,
            longitude: data.longitude,
            latitude: data.latitude,
            sensorName: sensor.sensorName,
            unidade: sensor.unidade,
            valor: sensor.valor,
            timestamp: data.timestamp
        }));
        
        // Inserir no repositório
        const ids = await repository.inserirVariasLeituras(leituras);
        console.log(`✅ ${ids.length} leituras inseridas`);
        
    } catch (error) {
        console.error('❌ Erro ao processar mensagem:', error);
    }
});

client.on('error', (error) => {
    console.error('❌ Erro MQTT:', error);
});

console.log('� Backend MQTT iniciado');
