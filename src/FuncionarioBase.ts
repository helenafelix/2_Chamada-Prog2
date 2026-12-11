import Departamento from './Departamento'
import SalarioInvalidoException from './excecoes/SalarioInvalidoException'

export default abstract class FuncionarioBase {
    private id: number;
    private nome: string;
    private cpf: string;
    private salarioBase: number;
    protected departamento: Departamento;

    constructor(id: number, nome: string, cpf: string, salarioBase: number, departamento: Departamento){
        if (salarioBase < 0) {
            throw new SalarioInvalidoException('O salário-base não pode ser negativo.');
        }
        this.id = id;
        this.nome = nome;
        this.cpf = cpf;
        this.salarioBase = salarioBase;
        this.departamento = departamento;
    }

    public getId(): number {
        return this.id
    }
    public getNome(): string {
        return this.nome
    }
    public getCpf(): string {
        return this.cpf
    }
    public getSalarioBase(): number {
        return this.salarioBase
    }
    public getDepartamento(): Departamento {
        return this.departamento
    }

    public setNome(nome: string): void {
        if (nome === '') {
            console.log('O nome não pode ser vazio!');
            return;
        }
        this.nome = nome
    }
    public setCpf(cpf: string): void {
        if (cpf === '') {
            console.log('O CPF não pode ser vazio!');
            return
        }
        this.cpf = cpf
    }
    public setSalarioBase(valor: number): void {
        if (valor <= 0) {
            throw new SalarioInvalidoException('O salário-base deve ser maior que zero.');
        }
        this.salarioBase = valor
    }
    public setDepartamento(departamento: Departamento): void {
        this.departamento = departamento
    }

    public abstract calcularRemuneracaoTotal(): number;
    public abstract getTipoContrato(): string;

}