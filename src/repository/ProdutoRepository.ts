import { Produto } from "../model/Produto";

export interface ProdutoRepository {
    cadastrar(produto: Produto): void;
    listar(): Produto[];
    buscarPorId(id: number): Produto | null;
    atualizar(produto: Produto): void;
    apagar(id: number): void;
}