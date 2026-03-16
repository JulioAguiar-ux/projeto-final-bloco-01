import { Produto } from "./abstrata";

export class Playstation5 extends Produto {
    private _tipoEdicao: string; 

    constructor(id: number, nome: string, preco: number, tipo: string) {
        super(id, nome, preco);
        this._tipoEdicao = tipo;
    }

    public get tipoEdicao(): string { return this._tipoEdicao; }

   
    public visualizar(): void {
        console.log("\n***************************");
        console.log("DADOS DO PLAYSTATION 5");
        console.log(`ID: ${this.id}`);
        console.log(`Nome: ${this.nome}`);
        console.log(`Preço: R$ ${this.preco.toFixed(2)}`);
        console.log(`Edição: ${this._tipoEdicao}`);
        console.log("***************************\n");
    }
}