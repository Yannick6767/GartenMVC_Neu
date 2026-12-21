export class Pflanze {
    constructor(private _Art: string, private _Wasserbedarf: number, private _Pflanzdatum: string) {}
    get Art(): string { return this._Art; }
    set Art(v: string) { this._Art = v; }
    get Wasserbedarf(): number { return this._Wasserbedarf; }
    set Wasserbedarf(v: number) { this._Wasserbedarf = v; }
    get Pflanzdatum(): string { return this._Pflanzdatum; }
    set Pflanzdatum(v: string) { this._Pflanzdatum = v; }
}
