import { Produto } from "./Produto";

export class ProdutoVestuario extends Produto {
    private _tamanho: string;
    private _cor: string;

    constructor(id: number, nome: string, preco: number, tamanho: string, cor: string) {
        super(id, nome, preco);
        this._tamanho = tamanho;
        this._cor = cor;
    }

    public get tamanho(): string {
        return this._tamanho;
    }
    public set tamanho(value: string) {
        this._tamanho = value;
    }

    public visualizar(): void {
        super.visualizar();
        console.log("Tamanho: " + this._tamanho);
    }
}