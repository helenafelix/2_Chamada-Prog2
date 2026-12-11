import Departamento from './Departamento'
import FuncionarioBase from './FuncionarioBase'
import Remuneravel from './Remuneravel'
import SalarioInvalidoException from './excecoes/SalarioInvalidoException'

export default class FuncionarioPJ extends FuncionarioBase implements Remuneravel {
    private valorHora: number
    private horasTrabalhadas: number

    constructor(id: number, nome: string, cpf: string, valorHora: number, horasTrabalhadas: number, departamento: Departamento) {
        super(id, nome, cpf, 0, departamento);

        if (valorHora <= 0) {
            throw new SalarioInvalidoException('O valor da hora deve ser maior que zero.');
        }
        if (horasTrabalhadas < 0) {
            throw new Error('As horas não podem ser negativas.');
        }

        this.valorHora = valorHora;
        this.horasTrabalhadas = horasTrabalhadas;
    }

    public getValorHora(): number {
        return this.valorHora
    }
    public getHorasTrabalhadas(): number {
        return this.horasTrabalhadas
    }

    public setValorHora(valor: number): void {
        if (valor <= 0) {
            throw new SalarioInvalidoException('O valor da hora deve ser maior que zero.');
        }
        this.valorHora = valor
    }
    public setHorasTrabalhadas(horas: number): void {
        if (horas < 0) {
            console.log('As horas não podem ser negativas!');
            return
        }
        this.horasTrabalhadas = horas
    }

    public calcularRemuneracaoTotal(): number {
        return this.valorHora * this.horasTrabalhadas
    }
    public getTipoContrato(): string {
        return 'PJ'
    }
}