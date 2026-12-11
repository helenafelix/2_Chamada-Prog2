import Departamento from './Departamento'
import FuncionarioBase from './FuncionarioBase'
import Remuneravel from './Remuneravel'
import SalarioInvalidoException from './excecoes/SalarioInvalidoException'

export default class FuncionarioCLT extends FuncionarioBase implements Remuneravel {
    private auxilioAlimentacao: number = 800;

    constructor(id: number, nome: string, cpf: string, salarioBase: number, departamento: Departamento){
        super(id, nome, cpf, salarioBase, departamento)

        if (salarioBase <= 0) {
            throw new SalarioInvalidoException('O salário-base do CLT deve ser maior que zero.');
        }
    }

    public calcularRemuneracaoTotal(): number {
        let desconto: number = this.getSalarioBase() * 0.11;
        return this.getSalarioBase() + this.auxilioAlimentacao - desconto;
    }
    public getTipoContrato(): string {
        return 'CLT'
    }
}