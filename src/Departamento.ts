export default class Departamento{
    private id: number;
    private nome: string;

    constructor(id: number, nome: string){
        this.id = id;
        this.nome = nome;
    }

    public getId(): number{
        return this.id;
    }
    public getNome(): string{
        return this.nome;
    }

    // public setId(id: number): void{ if (id <= 0){console.log('O id não pode ser nulo ou negativo!'); return}this.id = id;} -- Não sei se precisa

    public setNome(nome: string): void{
        if (nome === ''){
            console.log('O nome não pode ser vazio!');
            return
        }
        this.nome = nome;
    }
}