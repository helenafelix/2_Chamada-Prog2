import RHException from './RHException'

export default class FuncionarioNaoEncontradoException extends RHException{
    constructor(mensagem: string){
        super(mensagem)
        this.name = 'FuncionarioNaoEncontradoException';
    }
}