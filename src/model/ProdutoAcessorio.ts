import { Produto } from "./Produto";

export class ProtudoAcessorio extends Produto {
    private _material: string;
    private _cor: string;

    constructor(id: number, nome: string, preco: number, material: string, cor: string) {
        super(id, nome, preco);
        this._material = material;
        this._cor = cor;
    }

    public get material(): string {
        return this._material;
    }
    public set material(material: string) {
        this._material = material;
    }

    public get cor(): string {
        return this._cor;
    }
    public set cor(cor: string) {
        this._cor = cor;
    }

    public visualizar(): void {
        super.visualizar();
        console.log("Material: " + this._material);
        console.log("Cor: " + this._cor);
    }
}