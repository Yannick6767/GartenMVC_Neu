import { Garten } from '../Model/Garten.js';
import { Pflanze } from '../Model/Pflanze.js';
import { Bewaesserungsanlage } from '../Model/Bewaesserungsanlage.js';
import { GartenView } from '../View/GartenView.js';
export class GartenController {
    constructor(private garten: Garten, private anlage: Bewaesserungsanlage, private view: GartenView) { this.anzeigen(); }
    anzeigen() {
        this.view.zeigeGarten(this.garten);
        this.view.zeigePflanzen(this.garten, i => this.pflanzeLoeschen(i));
        this.view.zeigeAnlage(this.anlage);
    }
    pflanzeHinzufuegen(art: string, wasser: number, datum: string) {
        this.garten.addPflanze(new Pflanze(art,wasser,datum)); this.anzeigen();
    }
    pflanzeLoeschen(index: number) { this.garten.deletePflanze(index); this.anzeigen(); }
    bewaesserungStarten() { this.anlage.bewaessern(); this.anzeigen(); }
    bewaesserungStoppen() { this.anlage.stoppen(); this.anzeigen(); }
}
