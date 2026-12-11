import RHException from './RHException'

export default class CargaHorarioExtendidaExceptions extends RHException{
    constructor(mensagem: string){
        super(mensagem)
        this.name = 'CargaHorarioExtendidaExceptions'
    }
}