export default class Telefone {
  private _ddd: string;
  private _numero: number;
  private _tipo: string;

  constructor(ddd: string, numero: number, tipo: string) {
    this._ddd = ddd;
    this._numero = numero;
    this._tipo = tipo;
  }

  get ddd(): string{
    return this._ddd;
}
  set ddd(valor: string){
    this._ddd = valor;
}

  get numero(): number{
    return this._numero;
}
  set numero(valor: number){
    this._numero = valor;
}

  get tipo(): string{
    return this._tipo;
}
  set tipo(valor: string){
    this._tipo = valor;
}
}