# Projektna naloga 2 – Steam

## Opis projekta

Pri projektni nalogi sem izdelal spletno stran, ki temelji na izgledu prijavne strani Steam. Stran je oblikovana poenostavljeno in prilagojena šolski nalogi.

Glavni namen projekta je izdelava logotipa Steam s pomočjo Bézierjevih krivulj in značke SVG.

## Funkcionalnosti

- Poenostavljena prijavna stran Steam.
- Vnos testnih podatkov in preverjanje izpolnjenih polj.
- Checkbox »Remember me«.
- Prikaz sporočila ob neuspešni simulaciji prijave.
- Statična QR koda.
- Navigacija med prijavno stranjo in prikazom logotipov.
- Animirano risanje logotipa z uporabo funkcije `bezierCurveTo()`.
- Ponovno risanje logotipa z gumbom »Draw again«.
- Prikaz logotipa v formatih SVG in PNG.

## Uporabljene tehnologije

- HTML5 – struktura spletne strani.
- CSS3 – oblikovanje spletne strani.
- JavaScript – preverjanje vnosa in risanje logotipa.
- Canvas – risanje Bézierjevih krivulj.
- SVG – vektorski prikaz logotipa.

## Struktura projekta

| Datoteka | Opis |
|---|---|
| `login.html` | Prijavna stran |
| `index.html` | Glavna stran in prikaz in risanje logotipa |
| `style.css` | Oblikovanje spletnih strani |
| `script.js` | Preverjanje vnosa |
| `images/` | Slike, logotipi in QR koda |

## Bézierjeve krivulje

Za risanje logotipa sem uporabil naslednje JavaScript funkcije:

- `moveTo()` – določitev začetne točke.
- `bezierCurveTo()` – risanje Bézierjeve krivulje.
- `lineTo()` – risanje ravne črte.
- `stroke()` – izris obrobe.
- `fill()` – zapolnitev oblike z barvo.

Logotip se ob odprtju strani postopoma izriše na platnu Canvas.

## Zagon projekta

Projekt zaženemo tako, da odpremo datoteko `index.html` v spletnem brskalniku.

## Spletna stran

https://tristancebron.github.io/-Projektna_naloga_2/

## Opomba

Projekt je izdelan izključno za izobraževalne namene in ni povezan s podjetjem Valve. Prijava je samo simulacija in ne omogoča prijave v prave Steam račune. Prijavni podatki se ne shranjujejo ali pošiljajo.

## Avtor

Tristan Čebron

Šolsko leto 2026/2027
