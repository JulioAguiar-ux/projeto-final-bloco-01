import { ProdutoRepository } from "./interface";
import { Playstation5 } from "../herança";





export class ProdutoController implements ProdutoRepository {
    
    
    private listaProdutos: Array<Playstation5> = new Array<Playstation5>();

    public listarTodos(): void {
       
        if (this.listaProdutos.length === 0) {
            console.log("[Exception] O estoque está completamente vazio.");
            return;
        }
        
        console.log("\n--- Listagem de Estoque ---");
        for (let produto of this.listaProdutos) {
            produto.visualizar();
        }
    }

    public cadastrar(produto: Playstation5): void {
        try {
            
            if (produto.preco <= 0) {
                throw new Error("Preço inválido! O valor deve ser maior que zero.");
            }
            
            this.listaProdutos.push(produto);
            console.log(`\n PS5 ID ${produto.id} cadastrado com sucesso!`);
            
        } catch (error: any) {
            
            console.log(" [Erro no Cadastro]: " + error.message);
        }
    }

    public procurarPorId(id: number): void {
        try {
            let busca = this.buscarNoArray(id);

            if (busca === null) {
                // Lançamos uma exceção caso o ID não exista
                throw new Error(`O PlayStation com ID ${id} não foi encontrado.`);
            }

            busca.visualizar();

        } catch (error: any) {
            console.log("\n(Erro de Busca): " + error.message);
        }
    }

    public atualizar(produto: Playstation5): void {
        try {
            let busca = this.buscarNoArray(produto.id);

            if (busca !== null) {
                let indice = this.listaProdutos.indexOf(busca);
                this.listaProdutos[indice] = produto;
                console.log("\nAtualização concluída!");
            } else {
                throw new Error("ID inexistente. Não foi possível atualizar.");
            }
        } catch (error: any) {
            console.log("\n [Erro de Atualização]: " + error.message);
        }
    }

    public deletar(id: number): void {
        try {
            let busca = this.buscarNoArray(id);

            if (busca !== null) {
                let indice = this.listaProdutos.indexOf(busca);
               
                this.listaProdutos.splice(indice, 1);
                console.log(`\n O produto ID ${id} foi removido.`);
            } else {
                throw new Error("ID não encontrado para remoção.");
            }
        } catch (error: any) {
            console.log("\n(Erro ao Deletar): " + error.message);
        }
    }






// para auxiliar
    private buscarNoArray(id: number): Playstation5 | null {
        for (let p of this.listaProdutos) {
            if (p.id === id) {
                return p;
            }
        }
        return null;
    }
}