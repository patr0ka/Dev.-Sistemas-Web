import Cliente from "./cliente";
import Produto from "./produto";

export default class Venda {
    private _codigo: number;
    private _data: number;
    private _cliente: Cliente;
    private _produtos: Produto[];

    constructor(
        codigo: number,
        data: number,
        cliente: Cliente,
        produtos: Produto[]
    ) {
        this._codigo = codigo;
        this._data = data;
        this._cliente = cliente;
        this._produtos = produtos;
    }

    get codigo(): number {
        return this._codigo;
    }
    set codigo(valor: number) {
        this._codigo = valor;
    }

    get data(): number {
        return this._data;
    }
    set data(valor: number) {
        this._data = valor;
    }

    get cliente(): Cliente {
        return this._cliente;
    }
    set cliente(valor: Cliente) {
        this._cliente = valor;
    }

    get produtos(): Produto[] {
        return this._produtos;
    }
    set produtos(valor: Produto[]) {
        this._produtos = valor;
    }

    calcularTotal(): number {
        let soma: number = 0;
        for (let produto of this._produtos) {
            soma += produto.valor;
        }

        return soma;
    }
}