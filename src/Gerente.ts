import Departamento from "./Departamento";
import FuncionarioBase from "./FuncionarioBase";
import Remuneravel from "./Remuneravel";
import SalarioInvalidoException from "./excecoes/SalarioInvalidoException";

export default class Gerente extends FuncionarioBase implements Remuneravel {
    private bonusEquipe: number;
    private auxilioAlimentacao: number = 800;

    constructor(id: number, nome: string, cpf: string, salarioBase: number, bonusEquipe: number, departamento: Departamento) {
        super(id, nome, cpf, salarioBase, departamento)
        if (salarioBase <= 0 || bonusEquipe < 0) {
            throw new SalarioInvalidoException("Salário inválido ou bônus negativo.");
        }
        this.bonusEquipe = bonusEquipe;
    }

    public getBonusEquipe(): number {
        return this.bonusEquipe
    }

    public setBonusEquipe(valor: number): void {
        if (valor < 0) {
            console.log("O bônus não pode ser negativo!");
            return
        }
        this.bonusEquipe = valor;
    }

    public calcularRemuneracaoTotal(): number {
        let desconto: number = this.getSalarioBase() * 0.11;

        return this.getSalarioBase()
            + this.auxilioAlimentacao
            + this.bonusEquipe
            - desconto;
    }
    public getTipoContrato(): string {
        return 'Gerente'
    }
}