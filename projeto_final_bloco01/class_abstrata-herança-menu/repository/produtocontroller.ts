import { ProdutoRepository } from "./interface";
import { Playstation5 } from "../herança";



export class ProdutoController implements ProdutoRepository {
    
   
    private listaProdutos: Array<Playstation5> = new Array<Playstation5>();

    public cadastrar(produto: Playstation5): void {
        this.listaProdutos.push(produto);
        console.log("\nPlayStation cadastrado no sistema!");
    }

    public listarTodos(): void {
        for (let p of this.listaProdutos) {
            p.visualizar();
        }
    }

    public procurarPorId(id: number): void {
        let achou = false;
        for (let p of this.listaProdutos) {
            if (p.id === id) {
                p.visualizar();
                achou = true;
                break;
            }
        }
        if (!achou) console.log("\n ID não encontrado.");
    }

  
    public atualizar(produto: Playstation5): void {
       
    }

    public deletar(id: number): void {
      
} }