import { Garten } from './Model/Garten.js';
import { Pflanze } from './Model/Pflanze.js';
import { Bewaesserungsanlage } from './Model/Bewaesserungsanlage.js';
import { GartenView } from './View/GartenView.js';
import { GartenController } from './Controller/GartenController.js';
const garten = new Garten(50, 'Süd', 'Erde');
garten.addPflanze(new Pflanze('Rose', 5, '20.11.2026'));
const anlage = new Bewaesserungsanlage(100, 8, 'Aus');
const controller = new GartenController(garten, anlage, new GartenView());
const form = document.getElementById('pflanzenForm');
form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const art = document.getElementById('art').value;
    const wasserFeld = document.getElementById('wasser').value;
    const wasser = Number(wasserFeld);
    const datum = document.getElementById('datum').value;
    if (!art.trim() || !wasserFeld.trim() || !Number.isFinite(wasser) || wasser <= 0 || !datum) {
        alert('Bitte alle Felder richtig ausfüllen!');
        return;
    }
    controller.pflanzeHinzufuegen(art.trim(), wasser, datum);
    form.reset();
});
document.getElementById('starten')?.addEventListener('click', () => controller.bewaesserungStarten());
document.getElementById('stoppen')?.addEventListener('click', () => controller.bewaesserungStoppen());
