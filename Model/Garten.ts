import { Pflanze } from './Pflanze.js';
export class Garten {
    private _Pflanzen: Pflanze[] = [];
    constructor(private _Flaeche: number, private _Lage: string, private _Bodenart: string) {}
    get Flaeche(): number { return this._Flaeche; }
    get Lage(): string { return this._Lage; }
    get Bodenart(): string { return this._Bodenart; }
    get Pflanzen(): Pflanze[] { return this._Pflanzen; }
    addPflanze(pflanze: Pflanze) { this._Pflanzen.push(pflanze); }
    deletePflanze(index: number) { this._Pflanzen.splice(index, 1); }
}
