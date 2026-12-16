# Basiacco-gotchi

Digitalni ljubljenček v slogu Tamagotchija. Mali pikselni Basiacco prosi za biro („Pap pa bel… dame una bira!“), hodi v službo, spi, kliče mamo in pospravlja steklenice. Živi v realnem času, tudi ko je stran zaprta. Napredek se shrani v brskalnik.

## Igranje na spletu (GitHub Pages)

V repozitoriju odpri **Settings → Pages**, pod *Source* izberi vejo `main` in mapo `/ (root)`, shrani. Čez minuto je igra na naslovu `https://<uporabnik>.github.io/<repozitorij>/`.

## Namestitev kot aplikacija

Ko je igra na GitHub Pages, odpri povezavo na telefonu:

- **Android (Chrome):** pritisni gumb **Namesti aplikacijo** na strani ali **⋮ → Namesti aplikacijo / Dodaj na začetni zaslon**.
- **iPhone (Safari):** **Deli → Dodaj na začetni zaslon**.

Basiacco dobi svojo ikono, odpre se čez cel zaslon in deluje tudi brez interneta.
Ko spremeniš datoteke, v `sw.js` povečaj `VERSION` (npr. `basiacco-v2`), da telefoni dobijo novo verzijo.

## Igranje lokalno

Zaradi zvoka strani ne odpiraj z dvoklikom, ampak v tej mapi zaženi:

```
python3 -m http.server 8000
```

in odpri `http://localhost:8000`.

## Vsebina

- `index.html` – celotna igra
- `manifest.json`, `sw.js`, `icon-*.png` – da se igra namesti kot aplikacija in deluje brez interneta
- `*.mp3` – glasovi (Basiacco, Fabricio, mama) in pesem „Basiacco – Mamaaaa“
