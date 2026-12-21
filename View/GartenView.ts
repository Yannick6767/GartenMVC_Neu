import { Garten } from '../Model/Garten.js';
import { Bewaesserungsanlage } from '../Model/Bewaesserungsanlage.js';
export class GartenView {
    zeigeGarten(garten: Garten) {
        const info = document.getElementById('gartenInfo');
        if (info) info.textContent = `Dein Garten liegt im ${garten.Lage}en und hat ${garten.Bodenart} als Bodenart.`;
        this.text('flaecheWert', `${garten.Flaeche} m²`);
        this.text('lageWert', garten.Lage);
        this.text('bodenWert', garten.Bodenart);
        this.text('pflanzenZahl', String(garten.Pflanzen.length));
    }
    zeigePflanzen(garten: Garten, loeschen: (index: number) => void) {
        const liste = document.getElementById('pflanzenListe');
        if (!liste) return;
        liste.replaceChildren();
        garten.Pflanzen.forEach((pflanze, index) => {
            const card = document.createElement('article'); card.className = 'plant-card';
            const icon = document.createElement('div'); icon.className = 'plant-icon'; icon.textContent = '🌿';
            const body = document.createElement('div'); body.className = 'plant-copy';
            const titel = document.createElement('h3'); titel.textContent = pflanze.Art;
            const details = document.createElement('p'); details.textContent = `💧 ${pflanze.Wasserbedarf} Liter Wasserbedarf  ·  📅 ${pflanze.Pflanzdatum}`;
            const button = document.createElement('button'); button.type = 'button'; button.className = 'delete-btn';
            button.textContent = 'Entfernen'; button.setAttribute('aria-label', `${pflanze.Art} entfernen`);
            button.addEventListener('click', () => loeschen(index));
            body.append(titel,details); card.append(icon,body,button); liste.appendChild(card);
        });
        const leer = document.getElementById('pflanzenLeer'); if (leer) leer.hidden = garten.Pflanzen.length > 0;
    }
    zeigeAnlage(anlage: Bewaesserungsanlage) {
        const an = anlage.Status === 'Ein';
        this.text('anlageStatus', an ? 'Aktiv · Bewässerung läuft' : 'Inaktiv · Bereit zum Start');
        this.text('anlageStatusKlein', an ? 'ANLAGE LÄUFT' : 'ANLAGE AUS');
        this.text('kapazitaetWert', `${anlage.Kapazitaet} L`);
        this.text('zeitplanWert', `${anlage.Zeitplan} Std.`);
        document.getElementById('anlageKarte')?.classList.toggle('is-on', an);
        const dot = document.getElementById('statusDot'); dot?.classList.toggle('active',an);
    }
    private text(id: string, value: string) { const e = document.getElementById(id); if (e) e.textContent = value; }
}
