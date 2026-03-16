import readlinesync = require("readline-sync");
import { Produto } from "./src/model/Produto";
import { ProdutoVestuario } from "./src/model/ProdutoVestuario";
import { ProdutoAcessorio } from "./src/model/ProdutoAcessorio";
import { ProdutoRepository } from "./src/repository/ProdutoRepository";
import { ProdutoController } from "./src/controller/ProdutoController";

export function main() {
    let continuar: boolean = true;

    let produtos: ProdutoController = new ProdutoController();

    let opcao, numero, preco, tipo: number;
    let nome, tamanho, cor, material: string;
    const tiposProdutos: Array<string> = ["Vestuario", "Acessorio"];

    while(true){
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("           Adiministração de Produtos                ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Adicionar produto                    ");
        console.log("            2 - Listar todos os produtos             ");
        console.log("            3 - Buscar produto por Numero de Serie   ");
        console.log("            4 - Atualizar Dados do produto           ");
        console.log("            5 - Apagar produto                       ");
        console.log("            6 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");

        console.log("Digite a opção desejada: ");
        opcao = readlinesync.questionInt();

        if(opcao == 6){
            console.log("\nAdministração de Produtos");
            sobre();
            process.exit(0);
    }
    switch(opcao){
        case 1:
            console.log("\n\nCadastrar produto\n\n");

            console.log("Digite o nome do produto: ");
            nome = readlinesync.question();

            console.log("Digite o preço do produto: ");
            preco = readlinesync.questionFloat();

            console.log("Digite o tipo do produto: ");
            tipo = readlinesync.keyInSelect(tiposProdutos, "", {cancel: false}) + 1;

            switch(tipo){
                case 1:
                    console.log("Digite o tamanho do produto: ");
                    tamanho = readlinesync.question();
                    produtos.cadastrar(
                        new ProdutoVestuario(produtos.gerarId(), nome, preco, tamanho, ""));
                    break;
                case 2:
                    console.log("Digite o material do produto: ");
                    material = readlinesync.question();
                    produtos.cadastrar(
                        new ProdutoAcessorio(produtos.gerarId(), nome, preco, material, ""));
                    break;
            }

        case 2:
            console.log("\n\nListar todos os produtos\n\n");

            produtos.visualizar();

            break;
        case 3:
            console.log("\n\nBuscar produto por ID\n\n");

            console.log("Digite o número do produto: ");
            numero = readlinesync.questionInt("");
            produtos.buscarPorNumero(numero);
            
            break;
        case 4:
            console.log("\n\nAtualizar Dados do produto\n\n");

            console.log("Digite o ID do produto: ");
            numero = readlinesync.questionInt("");

            let buscaProduto = produtos.buscarProduto(numero);

            if(buscaProduto != null){
                console.log("Digite o nome do produto: ");
                nome = readlinesync.question();

                console.log("Digite o preço do produto: ");
                preco = readlinesync.questionFloat();

                console.log("Digite o tipo do produto: ");
                tipo = readlinesync.keyInSelect(tiposProdutos, "", {cancel: false}) + 1;
                
                switch(tipo){
                    case 1:
                        console.log("Digite o tamanho do produto: ");
                        tamanho = readlinesync.question();
                        produtos.atualizar(
                            new ProdutoVestuario(numero, nome, preco, tamanho, ""));
                        break;
                    case 2:
                        console.log("Digite o material do produto: ");
                        material = readlinesync.question();
                        produtos.atualizar(
                            new ProdutoAcessorio(numero, nome, preco, material, ""));
                        break;
                }}else{
                    console.log("\n\nProduto não encontrado\n\n");
                }
            break;
        case 5:
            console.log("\n\nRemover produto\n\n");
            console.log("Digite o número do produto: ");
            numero = readlinesync.questionInt("");
            produtos.remover(numero);

            break;

        default:
            console.log("\n\nOpção inválida, tente novamente\n\n");

            break;
         }

         continuar = readlinesync.keyInYNStrict("\n Deseja voltar para o menu? ");

        if(!continuar) break;
    }
}

function sobre(): void {
    console.log("*****************************************************");
    console.log("Programa desenvolvido por: Henrique Pereira Coelho");
    console.log("github.com/henrique05c/projeto_final_bloco_01");
    console.log("*****************************************************");
}

main();