import type {
    Generated,
} from 'kysely'

export interface LeituraSensor {

    id: Generated<number>;

    siteName: string;
    longitude: number;
    latitude: number;

    sensorName: string;
    unidade: string;

    valor: number;
    timestamp: string;

}

export interface SensorView {
    sensorName: string;
    unidade: string;
}

export interface SiteView {
    siteName: string;
    latitude: number;
    longitude: number;
    sensores: SensorView[];
}

export interface DatabaseSchema {
    leituras: LeituraSensor;
}