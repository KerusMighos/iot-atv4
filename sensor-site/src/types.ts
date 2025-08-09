export interface LeituraSite {
    timestamp: string;
    siteName: string;
    latitude: number;
    longitude: number;
    leituraSensores: LeituraSensor[];
}
export interface LeituraSensor {
    sensorName: string;
    valor: number;
    unidade: string;
}


export interface ConfigSite {
    siteName: string;
    latitude: number;
    longitude: number;
    sensores: ConfigSensor[];
}
export interface ConfigSensor {
    sensorName: string;
    min: number;
    max: number;
    variacao: number;
    unidade: string;
}


export type MqttConnState =
    | { status: 'disconnected'}
    | { status: 'connecting'}
    | { status: 'connected'};

