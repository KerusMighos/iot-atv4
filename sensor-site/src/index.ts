import { env } from "bun";
import type { ConfigSite } from "./types";
import Site from "./Site";
import { connect } from "mqtt";

let siteConfig: ConfigSite = JSON.parse(env.CONFIG || "{}");

console.log(JSON.stringify(siteConfig, null, 2));

let siteSimulado = new Site(siteConfig);

let mqtt = connect(
    "mqtt://mosquitto:1883",
    {
        clientId: `sensor-site-${siteSimulado.getSiteName()}`,
    }
);

mqtt.on("error", (err) => {
    console.error("Erro de conexão MQTT:", err);
});


setInterval(() => {

    if(mqtt.connected){
        const topic = `leitura`;
        const leitura = siteSimulado.lerTodosSensores();

        mqtt.publish(topic, JSON.stringify(leitura), { qos: 1 }, (err) => {
            if (err) {
                console.error(`Erro ao publicar no tópico ${topic}:`, err);
            } else {
                console.log(`Leitura publicada no tópico ${topic}`);
            }
        });
    } else {
        console.warn("MQTT não conectado. Tentando reconectar...");
        mqtt.reconnect();
    }

}, 1000);

