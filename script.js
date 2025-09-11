//seleziono gli elementi del DOM
const nomeInput = document.getElementById('nome-cognome');
const kmInput = document.getElementById('km');
const ageSelect = document.getElementById('age');
const generaBtn = document.getElementById('genera');
const annullaBtn = document.getElementById('annulla');
const bottomContainer = document.getElementById('bottom-container');
const nomeOutput = document.getElementById('nome-output');
const offertaOutput = document.getElementById('offerta-output');
const carrozzaOutput = document.getElementById('carrozza-output');
const codiceOutput = document.getElementById('codice-output');
const costoOutput = document.getElementById('costo-output');

//evento al pulsante genera 
generaBtn.addEventListener('click', function() {
    
    //leggo input
    const nome = nomeInput.value;
    const km = parseInt(kmInput.value);
    const eta = ageSelect.value;
    
    //calcolo del prezzo
    const prezzoKm = 0.21;
    let prezzoBase = km * prezzoKm;
    let sconto = 0;
    let tipoOfferta = 'Biglietto Standard';

    if (eta < 18) {
        sconto = 20;
        tipoOfferta = 'Biglietto Minorenne (Sconto 20%)';
    } else if (eta >= 65) {
        sconto = 40;
        tipoOfferta = 'Biglietto Over 65 (Sconto 40%)';
    }

    let prezzoFinale = prezzoBase - (prezzoBase * sconto / 100);

    //generazione dati random
    const numeroCarrozza = Math.floor(Math.random() * 10) + 1;
    const codiceCasuale = Math.floor(Math.random() * 90000) + 10000;

    //inserimento dati nella tabella html
    nomeOutput.textContent = nome;
    offertaOutput.textContent = tipoOfferta;
    carrozzaOutput.textContent = numeroCarrozza;
    codiceOutput.textContent = codiceCasuale;
    costoOutput.textContent = prezzoFinale.toFixed(2) + '€';

    //faccio vedere la sezione del biglietto generato
    bottomContainer.style.display = 'block';
});

// funzione per annullare e resettare il form
function annullaBiglietto() {
    nomeInput.value = '';
    kmInput.value = '';
    ageSelect.value = 'maggiorenne';
    bottomContainer.style.display = 'none';
}

//aggiungo evento a bottone annulla
annullaBtn.addEventListener('click', annullaBiglietto);