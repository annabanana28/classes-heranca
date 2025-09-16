declare class Conta {
    private titular;
    private saldo;
    constructor(_titular: string, _saldo: number);
    gettitular(): string;
    settitular(_titular: string): void;
    getsaldo(): number;
    setsaldo(_saldo: number): void;
    depositar(valor: number): void;
    sacar(valor: number): void;
    recuperarSaldo(): void;
}
export default Conta;
//# sourceMappingURL=Conta.d.ts.map