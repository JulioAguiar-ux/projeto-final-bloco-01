import readlinesync = require("readline-sync");
import { Playstation5 } from "./herança";





export function main() {
   
    let opcao: number = -1;
    let estoque: Array<Playstation5> = [];

    
    while (opcao !== 0) {
        console.log("\n========= LOJA PLAYSTATION 5 =========");
        console.log("1 - Adicionar PS5 ao Estoque");
        console.log("2 - Listar todos os produtos");
        console.log("3 - Consultar por ID");
        console.log("0 - Sair");
        console.log("======================================");

    
        opcao = readlinesync.questionInt("Escolha uma opcao: ");

        switch (opcao) {
            case 1:
                console.log("\n--- CADASTRO ---");
                let id = readlinesync.questionInt("Digite o ID: ");
                let preco = readlinesync.questionFloat("Digite o Preco: ");
                let versao = readlinesync.question("Versao (Digital/Fisica): ");

           
                if (preco > 0) {
                    let novoPs5 = new Playstation5(id, "playstation5",preco, versao);
                    estoque.push(novoPs5);
                    console.log(" SAÍDA DE DADOS: Produto adicionado com sucesso!");
                } else {
                   
                    console.log(" SAÍDA DE DADOS: Erro! O preco deve ser maior que zero.");
                }
                break;

            case 2:
               
                if (estoque.length === 0) {
                    console.log("\nSAÍDA DE DADOS: O estoque está vazio no momento.");
                } else {
                    console.log("\n--- LISTAGEM DE ESTOQUE ---");
                   
                    for (let item of estoque) {
                        item.visualizar();
                    }
                }
                break;

            case 3:
                let buscaId = readlinesync.questionInt("Digite o ID que busca: ");
               
                let encontrado = estoque.find(p => p.id === buscaId);
                
                if (encontrado) {
                    encontrado.visualizar();
                } else {
                    console.log(`\n SAÍDA DE DADOS: Produto com ID ${buscaId} não encontrado.`);
                }
                break;

            case 0:
                console.log("\nFinalizando o sistema... Até logo!");
                break;

            default:
                console.log("\n Opção inválida!");
                break;
        }
    }
}

main();