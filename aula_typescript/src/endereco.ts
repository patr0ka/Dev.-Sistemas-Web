export default class Endereco {
  private _rua: string;
  private _numero: number;
  private _cidade: string;
  private _estado: string;

  constructor(rua: string, numero: number, cidade: string, estado: string) {
    this._rua = rua;
    this._numero = numero;
    this._cidade = cidade;
    this._estado = estado;
  }

  get rua(): string{
    return this._rua;
}
  set rua(valor: string){
    this._rua = valor;
}

  get numero(): number{
    return this._numero;
}
  set numero(valor: number){
    this._numero = valor;
}

  get cidade(): string{
    return this._cidade;
}
  set cidade(valor: string){
    this._cidade = valor;
}

  get estado(): string{
    return this._estado;
}
  set estado(valor: string){
    this._estado = valor;
}
}