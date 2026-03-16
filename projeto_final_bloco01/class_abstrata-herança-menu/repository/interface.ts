import { Playstation5 } from "../herança";



export interface ProdutoRepository {
    cadastrar(produto: Playstation5): void;
    listarTodos(): void;
    procurarPorId(id: number): void;
    atualizar(produto: Playstation5): void;
    deletar(id: number): void;
}

