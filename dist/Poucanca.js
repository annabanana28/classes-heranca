import Conta from "./Conta.js";
class Poupanca extends Conta {
    taxaRendimento;
    constructor(_titular, _saldo, _taxaRendimento) {
        super(_titular, _saldo);
        this.taxaRendimento = _taxaRendimento;
    }
    gettaxaRendimento() {
        return this.taxaRendimento;
    }
    settaxaRendimento(_taxaRendimento) {
        this.taxaRendimento = _taxaRendimento;
    }
    renderJuros() {
        console.log(`O valor a render em juros é  ${this.renderJuros()}!`);
    }
}
export default Poupanca;
//# sourceMappingURL=Poucanca.js.map