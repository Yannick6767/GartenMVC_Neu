import { Pflanze } from '../Model/Pflanze.js';
export class GartenController {
    constructor(garten, anlage, view) {
        this.garten = garten;
        this.anlage = anlage;
        this.view = view;
        this.anzeigen();
    }
    anzeigen() {
        this.view.zeigeGarten(this.garten);
        this.view.zeigePflanzen(this.garten, i => this.pflanzeLoeschen(i));
        this.view.zeigeAnlage(this.anlage);
    }
    pflanzeHinzufuegen(art, wasser, datum) {
        this.garten.addPflanze(new Pflanze(art, wasser, datum));
        this.anzeigen();
    }
    pflanzeLoeschen(index) { this.garten.deletePflanze(index); this.anzeigen(); }
    bewaesserungStarten() { this.anlage.bewaessern(); this.anzeigen(); }
    bewaesserungStoppen() { this.anlage.stoppen(); this.anzeigen(); }
}
