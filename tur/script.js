// localStorage lagrer tekst i nettleseren.
// JSON.parse gjør lagret tekst om til en liste som JavaScript kan bruke.
function hentTurer() {
    return JSON.parse(localStorage.getItem("turer")) || [];
}

// Denne funksjonen oversetter knappenavnet til riktig HTML-fil.
function visSide(side) {
    var sider = {
        planlegg: "planleggtur.html",
        logg: "loggtur.html",
        statistikk: "statistikk.html",
        utfordringer: "utfordringer.html",
        innlogging: "login.html",
        venner: "venner.html"
    };

    // src endrer hvilken nettside iframe-elementet viser.
    document.getElementById("ramme").src = sider[side];
}

// Finn tur-skjemaet på siden for å knytte koden til riktig skjema.
var skjema = document.getElementById("tur-skjema");

if (skjema) {
    // onsubmit kjører når brukeren trykker på skjemaets send-knapp.
    skjema.onsubmit = function(event) {
        // Hindrer at hele siden lastes på nytt.
        event.preventDefault();

        // Hent verdiene fra feltene og lag dem i ett objekt.
        // Number gjør tekst som "5" om til tallet 5.
        var tur = {
            navn: document.getElementById("navn").value,
            distanse: Number(document.getElementById("distanse").value),
            tid: Number(document.getElementById("tid").value)
        };

        var turer = hentTurer();

        // push legger den nye turen sist i listen.
        turer.push(tur);

        // JSON.stringify gjør listen om til tekst for lagring.
        localStorage.setItem("turer", JSON.stringify(turer));

        document.getElementById("melding").textContent = "Turen ble lagret!";

        // reset tømmer feltene etter lagring.
        skjema.reset();
    };
}

// Denne delen kjører bare hvis elementet "antall" finnes på siden.
if (document.getElementById("antall")) {
    var turer = hentTurer();

    // Variablene starter på 0 fordi ingen summen er beregnet ennå.
    var totaltKilometer = 0;
    var totaltTid = 0;
    var lengsteTur = 0;

    // for-løkken går gjennom hver tur i listen.
    for (var i = 0; i < turer.length; i++) {
        totaltKilometer = totaltKilometer + turer[i].distanse;
        totaltTid = totaltTid + turer[i].tid;

        // Oppdaterer lengste tur hvis denne turen er lengre enn forrige.
        if (turer[i].distanse > lengsteTur) {
            lengsteTur = turer[i].distanse;
        }
    }

    // textContent skriver de beregnede verdiene inn i HTML-siden.
    document.getElementById("antall").textContent = turer.length;
    document.getElementById("kilometer").textContent = totaltKilometer + " km";
    document.getElementById("timer").textContent = totaltTid + " minutter";
    document.getElementById("lengste").textContent = lengsteTur + " km";
}

// Enkel læringsdemo: dette er ikke en sikker innlogging.
// Passordet verifiseres ikke og lagres ikke i denne versjonen.
var loginSkjema = document.getElementById("login-skjema");

if (loginSkjema) {
    loginSkjema.onsubmit = function(event) {
        event.preventDefault();

        var brukernavn = document.getElementById("brukernavn").value;

        // Lagrer brukernavnet slik at en annen side kan lese det.
        localStorage.setItem("innloggetBruker", brukernavn);
        document.getElementById("login-melding").textContent =
            "Du er logget inn som " + brukernavn + ".";
    };
}

// Leser og viser den brukeren som sist ble registrert som innlogget.
var brukerVisning = document.getElementById("bruker");

if (brukerVisning) {
    var innloggetBruker = localStorage.getItem("innloggetBruker");
    brukerVisning.textContent = innloggetBruker || "Ingen bruker er logget inn.";
}

// Denne delen henter venneskjemaet og lager listen i HTML.
var vennSkjema = document.getElementById("venn-skjema");

if (vennSkjema) {
    var vennListe = document.getElementById("venn-liste");
    var venner = JSON.parse(localStorage.getItem("venner")) || [];

    // Lager listen på nytt, slik at alle lagrede venner vises.
    function visVenner() {
        // Fjerner tidligere <p>-elementer for å unngå duplikater.
        vennListe.innerHTML = "";

        for (var i = 0; i < venner.length; i++) {
            // createElement lager et nytt HTML-element med JavaScript.
            var punkt = document.createElement("p");
            punkt.textContent = venner[i];

            // appendChild setter det nye elementet inn i venn-liste-diven.
            vennListe.appendChild(punkt);
        }
    }

    visVenner();

    vennSkjema.onsubmit = function(event) {
        event.preventDefault();

        var navn = document.getElementById("venn-navn").value.trim();

        if (navn !== "") {
            venner.push(navn);
            localStorage.setItem("venner", JSON.stringify(venner));
            visVenner();
            vennSkjema.reset();
        }
    };
}