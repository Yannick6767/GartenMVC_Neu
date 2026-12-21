export class Bewaesserungsanlage {
    constructor(_Kapazitaet, _Zeitplan, _Status) {
        this._Kapazitaet = _Kapazitaet;
        this._Zeitplan = _Zeitplan;
        this._Status = _Status;
    }
    get Kapazitaet() { return this._Kapazitaet; }
    get Zeitplan() { return this._Zeitplan; }
    get Status() { return this._Status; }
    bewaessern() { this._Status = 'Ein'; }
    stoppen() { this._Status = 'Aus'; }
}
