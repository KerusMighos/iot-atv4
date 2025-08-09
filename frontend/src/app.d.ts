// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};

// Tipos para as leituras de sensores
export interface LeituraSensor {
	id: number;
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

export interface ApiResponse<T> {
	success: boolean;
	data: T;
	count?: number;
}
