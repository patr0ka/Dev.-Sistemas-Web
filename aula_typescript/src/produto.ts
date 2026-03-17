export default class Produto {
  private _codigo: number;
  private _descricao: string;
  private _valor: number;

  constructor(codigo: number, descricao: string, valor: number) {
    this._codigo = codigo;
    this._descricao = descricao;
    this._valor = valor;
  }

  get codigo(): number{
    return this._codigo;
}
  set codigo(valor: number){
    this._codigo = valor;
}

  get descricao(): string{
    return this._descricao;
}
  set descricao(valor: string){
    this._descricao = valor;
}

  get valor(): number{
    return this._valor;
}
  set valor(valor: number){
    this._valor = valor;
}
}