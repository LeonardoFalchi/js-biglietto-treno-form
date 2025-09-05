//selezione elementi input
const km = document.getElementById("km");
const age = document.getElementById("age");
const genera = document.getElementById("genera");

//ELABORAZIONE CALCOLO BIGLIETTO
//prezzo base
genera.addEventListener("click",
    function () {
        const prezzoKm = 0.21;
        let prezzoBase = km.value * prezzoKm;
        //nessuno sconto
        let sconto = 0;
        //sconti
        if (age.value < 18) {
            sconto = 20;
        } else if (age.value > 65) {
            sconto = 40;
        }
        //prezzo finale
        let prezzoFinale = prezzoBase - (prezzoBase * sconto / 100);
        //output
        console.log(`Il prezzo del biglietto è di: €${prezzoFinale.toFixed(2)}`);
    });
