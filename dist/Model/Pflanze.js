export class Pflanze {
    constructor(_Art, _Wasserbedarf, _Pflanzdatum) {
        this._Art = _Art;
        this._Wasserbedarf = _Wasserbedarf;
        this._Pflanzdatum = _Pflanzdatum;
    }
    get Art() { return this._Art; }
    set Art(v) { this._Art = v; }
    get Wasserbedarf() { return this._Wasserbedarf; }
    set Wasserbedarf(v) { this._Wasserbedarf = v; }
    get Pflanzdatum() { return this._Pflanzdatum; }
    set Pflanzdatum(v) { this._Pflanzdatum = v; }
}
