import RHException from './RHException';

export default class FuncionarioJaCadastradoException extends RHException {
    constructor(mensagem: string) {
        super(mensagem)
        this.name = 'FuncionarioJaCadastradoException';
    }
}