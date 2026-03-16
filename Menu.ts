import readlinesync = require("readline-sync");
import { Produto } from "./src/model/Produto";
import { ProdutoVestuario } from "./src/model/ProdutoVestuario";
import { ProtudoAcessorio } from "./src/model/ProdutoAcessorio";
import { ProdutoRepository } from "./src/repository/ProdutoRepository";

export function main() {

    let opcao: number;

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

            break;
        case 2:
            console.log("\n\nListar todos os produtos\n\n");

            break;
        case 3:
            console.log("\n\nBuscar produto por Numero de Serie\n\n");
            
            break;
        case 4:
            console.log("\n\nAtualizar Dados do produto\n\n");
            
            break;
        case 5:
            console.log("\n\nApagar produto\n\n");

            break;

        default:
            console.log("\n\nOpção inválida, tente novamente\n\n");

            break;
         }
    }
}

function sobre(): void {
    console.log("*****************************************************");
    console.log("Programa desenvolvido por: Henrique Pereira Coelho");
    console.log("github.com/henrique05c/projeto_final_bloco_01");
    console.log("*****************************************************");
}

main();