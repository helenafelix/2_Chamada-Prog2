import Departamento from './Departamento';
import FuncionarioBase from './FuncionarioBase';
import FuncionarioJaCadastradoException from './excecoes/FuncionarioJaCadastradoException';
import FuncionarioNaoEncontradoException from './excecoes/FuncionarioNaoEncontradoException';

export default class Empresa {
    private funcionarios: FuncionarioBase[] = [];
    private departamentos: Departamento[] = [];

    constructor() {
        this.funcionarios = [];
        this.departamentos = [];
    }

    public adicionarDepartamento(departamento: Departamento): void {
        this.departamentos.push(departamento);
    }

    public cadastrarFuncionario(funcionario: FuncionarioBase): void {
        for (const funcionarioAtual of this.funcionarios) {
            if (
                funcionarioAtual.getId() === funcionario.getId() ||
                funcionarioAtual.getCpf() === funcionario.getCpf()
            ) {
                throw new FuncionarioJaCadastradoException(
                    'Já existe um funcionário com esse ID ou CPF.'
                );
            }
        }

        this.funcionarios.push(funcionario);
    }

    public buscarFuncionario(id: number): FuncionarioBase {
        for (const funcionario of this.funcionarios) {
            if (funcionario.getId() === id) {
                return funcionario;
            }
        }

        throw new FuncionarioNaoEncontradoException(
            'Funcionário não encontrado.'
        );
    }

    public removerFuncionario(id: number): void {
        const indice = this.funcionarios.findIndex(
            funcionario => funcionario.getId() === id
        );

        if (indice !== -1) {
            this.funcionarios.splice(indice, 1);
            return;
        }

        throw new FuncionarioNaoEncontradoException(
            'Não foi possível remover: funcionário não encontrado.'
        );
    }

    public calcularFolhaPagamentoTotal(): number {
        let total: number = 0;

        for (const funcionario of this.funcionarios) {
            total += funcionario.calcularRemuneracaoTotal();
        }

        return total;
    }

    public listarFuncionarios(): void {
        for (const funcionario of this.funcionarios) {
            console.log(
                funcionario.getNome() + ' - ' +
                funcionario.getTipoContrato() + ' - R$ ' +
                funcionario.calcularRemuneracaoTotal()
            );
        }
    }

    public listarDepartamentos(): void {
        for (const departamento of this.departamentos) {
            console.log(departamento.getNome());
        }
    }
}