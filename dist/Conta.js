class Conta {
    titular;
    saldo;
    constructor(_titular, _saldo) {
        this.titular = _titular;
        this.saldo = _saldo;
    }
    gettitular() {
        return this.titular;
    }
    settitular(_titular) {
        this.titular = _titular;
    }
    getsaldo() {
        return this.saldo;
    }
    setsaldo(_saldo) {
        this.saldo = _saldo;
    }
    depositar(valor) {
        console.log(`O valor depositado é ${this.depositar}!`);
    }
    sacar(valor) {
        console.log(`O valor sacado é ${this.sacar}!`);
    }
    recuperarSaldo() {
        console.log(`O valor sacado é ${this.recuperarSaldo}!`);
    }
}
export default Conta;
//# sourceMappingURL=Conta.js.map