import readlinesync = require("readline-sync");
import { Playstation5 } from "./herança";
import { ProdutoController } from "./repository/produtocontroller";



export function main() {
    
    let produtos = new ProdutoController();

    let opcao: number = -1;

    while (opcao !== 0) {
        console.log("\n*****************************************************");
        console.log("             SISTEMA DE ESTOQUE - PS5                ");
        console.log("*****************************************************");
        console.log("            1 - Cadastrar PlayStation 5              ");
        console.log("            2 - Listar todos os PS5                  ");
        console.log("            3 - Buscar PS5 por ID                    ");
        console.log("            4 - Atualizar Preco/Dados                ");
        console.log("            5 - Apagar PlayStation                   ");
        console.log("            0 - Sair                                 ");
        console.log("*****************************************************");

        opcao = readlinesync.questionInt("\nEscolha uma opcao: ");

        switch (opcao) {
            case 1: {
                console.log("\n--- NOVO CADASTRO ---");
                let id = readlinesync.questionInt("Digite o ID: ");
                let preco = readlinesync.questionFloat("Digite o Preco: ");
                let versao = readlinesync.question("Versao (Fisica/Digital): ");
                produtos.cadastrar(new Playstation5(id, "playstation5", preco, versao));
                break;
            }

            case 2: {
                console.log("\n--- LISTA DE ESTOQUE ---");
              
                produtos.listarTodos();
                break;
            }

            case 3: {
                let buscaId = readlinesync.questionInt("\nDigite o ID que deseja buscar: ");
                produtos.procurarPorId(buscaId);
                break;
            }

            case 4: {
                console.log("\n--- ATUALIZAR DADOS ---");
                let id = readlinesync.questionInt("Digite o ID do PS5: ");
                let preco = readlinesync.questionFloat("Novo Preco: ");
                let versao = readlinesync.question("Nova Versao: ");

               
                produtos.atualizar(new Playstation5(id, "playstation5", preco, versao));
                break;
            }

            case 5: {
                let idApagar = readlinesync.questionInt("\nDigite o ID que deseja remover: ");
              
                produtos.deletar(idApagar);
                break;
            }

            case 0:
                console.log("\n Saindo do sistema... Até logo!");
                break;

            default:
                console.log("\n Opção inválida!");
                break;
        }
    }
}

main();