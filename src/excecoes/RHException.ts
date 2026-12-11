export default class RHException extends Error{
    constructor(mensagem: string){
        super(mensagem);
        this.name = "RHException";
    }
}