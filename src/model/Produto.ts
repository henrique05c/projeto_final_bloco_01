export abstract class Produto {
    private _numero: number;
    private _nome: string;
    private _preco: number;
    private _tipo: string;

    constructor(numero: number, nome: string, preco: number) {
        this._numero = numero;
        this._nome = nome;
        this._tipo = nome;
        this._preco = preco;
    }

    public get numero(): number {
    return this._numero;
    }
    public set numero(numero: number) {
        this._numero = numero;
    }

    public get nome(): string {
        return this._nome;
    }
    public set nome(nome: string) {
        this._nome = nome;
    }

    public get preco(): number {
        return this._preco;
    }
    public set preco(preco: number) {
        this._preco = preco;
    }

    public get tipo(): string {
        return this._tipo;
    }
    public set tipo(tipo: string) {
        this._tipo = tipo;
    }

    public visualizar(): void {
        let tipo: string = "";

        switch (this._tipo) {
            case "Vestuario":
                tipo = "Vestuário";
                break;
            case "Acessorio":
                tipo = "Acessório";
                break;
        }

    console.log("\n\n******************************************************");
    console.log("Dados do produto");
    console.log("******************************************************");
    console.log("Número: " + this._numero);
    console.log("Nome: " + this._nome);
    console.log("Preço: R$ " + this._preco.toFixed(2));
    console.log("Tipo: " + tipo);
    }
}
