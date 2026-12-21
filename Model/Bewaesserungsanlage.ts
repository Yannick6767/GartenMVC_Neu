export class Bewaesserungsanlage {
    constructor(private _Kapazitaet: number, private _Zeitplan: number, private _Status: string) {}
    get Kapazitaet(): number { return this._Kapazitaet; }
    get Zeitplan(): number { return this._Zeitplan; }
    get Status(): string { return this._Status; }
    bewaessern() { this._Status = 'Ein'; }
    stoppen() { this._Status = 'Aus'; }
}
