# Så fungerer koden

Dette er en enkel forklaring av de viktigste konseptene i prosjektet.

## Filene har ulike oppgaver

- `index.html` inneholder hovedsiden og menyen.
- `login.html` inneholder innloggingsskjemaet.
- `venner.html` viser bruker og venneliste.
- `script.js` inneholder JavaScript-koden som gjør siden dynamisk.
- `style.css` bestemmer utseendet.

## Navigasjon

Når en menyknapp trykkes, kaller den på `visSide()` i `script.js`.
Funksjonen finner riktig HTML-fil i objektet `sider` og endrer `src`
på iframe-elementet i hovedsiden.

## Skjemahendelser

Et skjema samler brukerens svar i input-felt.
`document.getElementById()` finner et HTML-element ved hjelp av elementets `id`.
`onsubmit` er en hendelse som kjører kode når skjemaet sendes.
`event.preventDefault()` hindrer at siden lastes på nytt.

## localStorage

`localStorage` lagrer tekst i nettleseren.

- `setItem()` lagrer en verdi.
- `getItem()` henter en verdi.
- `JSON.stringify()` gjør en liste om til tekst.
- `JSON.parse()` gjør tekst om til en JavaScript-liste.

Turen lagres under navnene `"turer"` og vennene under `"venner"`.

## for-løkker

En for-løkke gjentar kode et bestemt antall ganger.
På statistikk-siden brukes den til å summere turer.
På venn-siden brukes den til å lage ett HTML-element for hver venn.

## Om innloggingen

Innloggingen er bare en læringsdemo.
Den lagrer brukernavnet i nettleseren, men verifiserer ikke passordet.
I en ekte nettside må innlogging skje gjennom en sikker server.