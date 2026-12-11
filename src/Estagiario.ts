import Departamento from './Departamento'
import FuncionarioBase from './FuncionarioBase'
import Remuneravel from "./Remuneravel"
import SalarioInvalidoException from './excecoes/SalarioInvalidoException'
import CargaHorariaExcedidaException from './excecoes/CargaHorariaExcedidaException'

export default class Estagiario extends FuncionarioBase implements Remuneravel {
    private bolsaAuxilio: number;
    private horasTrabalhadas: number;
    private auxilioTransporte: number = 200;

    constructor(id: number, nome: string, cpf: string, bolsaAuxilio: number, horasTrabalhadas: number, departamento: Departamento){
        super(id, nome, cpf, 0, departamento)

        if (bolsaAuxilio <= 0) {
            throw new SalarioInvalidoException('A bolsa-auxílio deve ser maior que zero.');
        }
        if (horasTrabalhadas > 120) {
            throw new CargaHorariaExcedidaException('O estagiário não pode ultrapassar 120 horas mensais.');
        }
        if (horasTrabalhadas < 0) {
            throw new Error('As horas não podem ser negativas.');
        }

        this.bolsaAuxilio = bolsaAuxilio;
        this.horasTrabalhadas = horasTrabalhadas;
    }

    public getBolsaAuxilio(): number {
        return this.bolsaAuxilio
    }
    public getHorasTrabalhadas(): number {
        return this.horasTrabalhadas
    }

    public setBolsaAuxilio(valor: number): void {
        if (valor <= 0) {
            throw new SalarioInvalidoException('A bolsa-auxílio deve ser maior que zero.');
        }
        this.bolsaAuxilio = valor
    }
    public setHorasTrabalhadas(horas: number): void {
        if (horas > 120) {
            throw new CargaHorariaExcedidaException('O estagiário não pode ultrapassar 120 horas mensais.');
        }
        if (horas < 0) {
            console.log('As horas não podem ser negativas!');
            return
        }
        this.horasTrabalhadas = horas
    }

    public calcularRemuneracaoTotal(): number {
        return this.bolsaAuxilio + this.auxilioTransporte
    }
    public getTipoContrato(): string {
        return 'Estágio'
    }
}