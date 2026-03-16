import { Produto } from "../model/Produto";

export interface ProdutoRepository {
    cadastrar(produto: Produto): void;
    visualizar(): void;
    buscarPorNumero(id: number): void;
    atualizar(produto: Produto): void;
    remover(id: number): void;
}