import type { ConfigSite, ConfigSensor, LeituraSite } from './types';
import SensorSimulado from './SensorSimulado';

class Site {
    private siteName: string;
    private latitude: number;
    private longitude: number;
    
    private sensores: SensorSimulado[];

    constructor(config: ConfigSite) {
        this.siteName = config.siteName;
        this.latitude = config.latitude;
        this.longitude = config.longitude;
        this.sensores = config.sensores.map(sensorConfig => 
            new SensorSimulado(sensorConfig)
        );
    }

    public getSiteName(): string {
        return this.siteName;
    }

    public lerTodosSensores(): LeituraSite {
        const timestamp = new Date().toISOString();
        
        return {
                timestamp,
                siteName: this.siteName,
                latitude: this.latitude,
                longitude: this.longitude,

                leituraSensores: this.sensores.map(sensor => sensor.lerValor())
            };
        
    }

}

export default Site;
