export class Garten {
    constructor(_Flaeche, _Lage, _Bodenart) {
        this._Flaeche = _Flaeche;
        this._Lage = _Lage;
        this._Bodenart = _Bodenart;
        this._Pflanzen = [];
    }
    get Flaeche() { return this._Flaeche; }
    get Lage() { return this._Lage; }
    get Bodenart() { return this._Bodenart; }
    get Pflanzen() { return this._Pflanzen; }
    addPflanze(pflanze) { this._Pflanzen.push(pflanze); }
    deletePflanze(index) { this._Pflanzen.splice(index, 1); }
}
