class Conta {
    private titular: string;
    private saldo: number;

    constructor(_titular: string, _saldo: number) {
        this.titular = _titular;
        this.saldo = _saldo;
    }

    public depositar(valor: number): void {
        this.saldo += valor;
        console.log(`o valor repositado é de R$ ${valor.toFixed(2)}. saldo atual: R$ ${this.recuperarSaldo().toFixed(2)}`);
    }

    public sacar(valor: number): void {
        if (this.saldo >= valor) {
            this.saldo -= valor;
            console.log(`saque no valor de R$ ${valor.toFixed(2)} realizado com sucesso! saldo atual: R$ ${this.recuperarSaldo().toFixed(2)}`);
        }
        else {
            console.log(` não foi possivel realizar o saque no valor de R$ ${valor.toFixed(2)}. saldo insuficiente, saldo atual é de: R$ ${this.recuperarSaldo().toFixed(2)}`);
        }
    }

    public recuperarSaldo(): number {
        return this.saldo;
    }


    public getTitular(): string {
        return this.titular;
    }

    public getSaldo(): number {
        return this.saldo;
    }

    public setTitular(_titular: string): void {
        this.titular = _titular;
    }

    public setSaldo(_saldo: number): void {
        this.saldo = _saldo;
    }
}

export default Conta;