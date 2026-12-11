import Departamento from "./Departamento"
import Empresa from "./Empresa"
import FuncionarioCLT from "./FuncionarioCLT"
import FuncionarioPJ from "./FuncionarioPJ"
import Estagiario from "./Estagiario"
import Gerente from "./Gerente" 
import FuncionarioJaCadastradoException from "./excecoes/FuncionarioJaCadastradoException"
import FuncionarioNaoEncontradoException from "./excecoes/FuncionarioNaoEncontradoException"
import SalarioInvalidoException from "./excecoes/SalarioInvalidoException"
import CargaHorariaExcedidaException from "./excecoes/CargaHorariaExcedidaException"

let empresa = new Empresa();

// departamentos
let ti = new Departamento(1, "TI");
let rh = new Departamento(2, "Recursos Humanos");

empresa.adicionarDepartamento(ti);
empresa.adicionarDepartamento(rh);


// funncionarios
let clt = new FuncionarioCLT(1, "Ana", "11111111111", 3000, ti);
let pj = new FuncionarioPJ(2, "Bruno", "22222222222", 80, 100, ti);
let estagiario = new Estagiario(3, "Carla", "33333333333", 1200, 100, rh);
let gerente = new Gerente(4, "Daniel", "44444444444", 5000, 1000, rh);

// cadastro funcionarios
empresa.cadastrarFuncionario(clt);
empresa.cadastrarFuncionario(pj);
empresa.cadastrarFuncionario(estagiario);
empresa.cadastrarFuncionario(gerente);

// listar funcionarios
console.log("=== FUNCIONÁRIOS ===");
empresa.listarFuncionarios();

// clculando folh
console.log("=== FOLHA DE PAGAMENTO ===");
console.log("Total: R$ " + empresa.calcularFolhaPagamentoTotal());


// testes
console.log("=== TESTE DE CPF REPETIDO ===");
try {
    let repetido = new FuncionarioCLT(5, "Outra pessoa", "11111111111", 2500, ti);
    empresa.cadastrarFuncionario(repetido);
} catch (erro) {
    if (erro instanceof FuncionarioJaCadastradoException) {
        console.log(erro.message);
    }
}

console.log("=== TESTE DE FUNCIONÁRIO INEXISTENTE ===");
try {
    empresa.buscarFuncionario(99);
} catch (erro) {
    if (erro instanceof FuncionarioNaoEncontradoException) {
        console.log(erro.message);
    }
}

console.log("=== TESTE DE SALÁRIO INVÁLIDO ===");
try {
    let invalido = new FuncionarioCLT(6, "Eva", "55555555555", 0, ti);
    empresa.cadastrarFuncionario(invalido);
} catch (erro) {
    if (erro instanceof SalarioInvalidoException) {
        console.log(erro.message);
    }
}

console.log("=== TESTE DE CARGA HORÁRIA ===");
try {
    let estagiarioInvalido = new Estagiario(7, "Felipe", "66666666666", 1000, 130, rh);
    empresa.cadastrarFuncionario(estagiarioInvalido);
} catch (erro) {
    if (erro instanceof CargaHorariaExcedidaException) {
        console.log(erro.message);
    }
}