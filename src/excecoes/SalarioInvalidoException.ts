import RHException from './RHException';

export default class SalarioInvalidoException extends RHException {
    constructor(mensagem: string) {
        super(mensagem);
        this.name = 'SalarioInvalidoException';
    }
}