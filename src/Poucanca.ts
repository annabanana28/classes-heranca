import Conta from "./Conta.js";

class Poupanca extends Conta {
    private taxaRendimento: number;

    constructor(_titular: string, _saldo: number, _taxaRendimento: number) {
        super(_titular, _saldo);
        this.taxaRendimento = _taxaRendimento;
    }

    public renderJuros(): void {
        let saldo: number = this.getSaldo();
        this.setSaldo(saldo + (saldo * this.taxaRendimento));

        console.log(`juros recuperados, saldo atual: ${this.recuperarSaldo().toFixed(2)}`);
    }

    public getTaxaRendimento(): number {
        return this.taxaRendimento;
    }

    public setTaxaRendimento(_taxaRendimento: number): void {
        this.taxaRendimento = _taxaRendimento;
    }
}

export default Poupanca;
