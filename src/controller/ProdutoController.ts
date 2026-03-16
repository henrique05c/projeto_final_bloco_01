import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository {

    private listaProdutos: Array<Produto> = new Array<Produto>();
    id: number = 0;
    tipo: number;


    cadastrar(produto: Produto): void {
        this.listaProdutos.push(produto);
        console.log("\n\nProduto cadastrado com sucesso\n\n");
    }
    visualizar(): void {
        for (let produto of this.listaProdutos) {
            produto.visualizar();
        }
    }
    buscarPorNumero(numero: number):void {
        let buscaProduto = this.buscarProduto(numero);

        if(buscaProduto != null){
            buscaProduto.visualizar();
        }else{
            console.log("\n\nProduto não encontrado\n\n");
        }
    }
    atualizar(produto: Produto): void {
        let buscaProduto = this.buscarProduto(produto.numero);

        if(buscaProduto != null){
            this.listaProdutos[this.listaProdutos.indexOf(buscaProduto)] = produto;
            console.log("\n\nProduto atualizado com sucesso\n\n");
        }else{
            console.log("\n\nProduto não encontrado\n\n");
        }
    }
    remover(id: number): void {
        
        try{
        let cont: number = 0;
        let encontrado: boolean = false;

        for(let produto of this.listaProdutos){
            if(produto.numero == id){
                this.listaProdutos.splice(cont);
                encontrado = true;
                console.log("\n\nProduto Removido com sucesso\n\n");
                break;
            }
    }
    }catch(error: any){
        console.log(error.message);
    }
}

    
    


    public gerarId(): number {
        return this.id++;
    }

    public buscarProduto(numero: number): Produto | null {
        for (let produto of this.listaProdutos) {
            if (produto.numero === numero) {
                return produto;
            }
        }
        return null;
    }   
}