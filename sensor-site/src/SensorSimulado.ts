import type { LeituraSensor, ConfigSensor } from './types';

class SensorSimulado {

    private sensorName: string;
    private unidade: string;

    private valorAtual: number;
    private min: number;
    private max: number;
    private variacao: number;

    constructor(config: ConfigSensor) {
        this.sensorName = config.sensorName;
        this.min = config.min;
        this.max = config.max;
        this.variacao = config.variacao;
        this.unidade = config.unidade;
        this.valorAtual = this._random(config.min, config.max);
    }

    private _random(min: number, max: number): number {
        return Math.random() * (max - min) + min;
    }

    public lerValor(): LeituraSensor {
        const delta = this._random(-this.variacao, this.variacao);

        let novoValor = this.valorAtual + delta;

        // Limita o valor ao intervalo permitido
        novoValor = Math.min(this.max, Math.max(this.min, novoValor));

        this.valorAtual = novoValor;
        
        return {
            sensorName: this.sensorName,
            valor: parseFloat(novoValor.toFixed(2)),
            unidade: this.unidade
        };
    }

    public getNome(): string {
        return this.sensorName;
    }

    public getUnidade(): string {
        return this.unidade;
    }
}

export default SensorSimulado;