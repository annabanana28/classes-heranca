import Conta from "./Conta.js";
class Corrente extends Conta {
    taxaManutencao;
    constructor(_titular, _saldo, _taxaManutencao) {
        super(_titular, _saldo);
        this.taxaManutencao = _taxaManutencao;
    }
    gettaxaManutencao() {
        return this.taxaManutencao;
    }
    settaxaManutencao(_taxaManutencao) {
        this.taxaManutencao = _taxaManutencao;
    }
    cobrarTaxa() {
        console.log(`A conta corrente deve ${this.cobrarTaxa()}!`);
    }
}
export default Corrente;
//# sourceMappingURL=Corrente.js.map