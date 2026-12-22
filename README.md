# Basiaccotchi

Digitalni ljubljenček v slogu Tamagotchija. Mali pikselni Basiacco prosi za biro („Pap pa bel… dame una bira!“), hodi v službo, spi, kliče mamo in pospravlja steklenice. Živi v realnem času, tudi ko je stran zaprta. Napredek se shrani v brskalnik.

## Igranje na spletu (GitHub Pages)

V repozitoriju odpri **Settings → Pages**, pod *Source* izberi vejo `main` in mapo `/ (root)`, shrani. Čez minuto je igra na naslovu `https://<uporabnik>.github.io/<repozitorij>/`.

## Žeja in smrt

Če Basiacco 3 dni ne dobi pijače, začne prositi „Pa bel, dame subito una bira che sto per crepar de sede!“ in na strani se pokaže rdeče opozorilo. Po 4 dneh umre od žeje (nagrobnik in duh). Z gumbom „Nov Basiacco“ dobiš novega, ki se šteje naprej (Basiacco št. 2, 3 …).

## Pijan

Če dobi 5 pijač v 20 minutah, se napije: žeja pade na nič, opoteka se, z zapletenim jezikom reče „Orco dindio… non rivo nianca star in pie…“, pade in zaspi. Zbudiš ga lahko šele čez 15 minut.

## Služba

V službi dela na viličarju: iz skladišča na kamion naloži 3 palete (vse skupaj 40 sekund), s čikom v ustih. Kamion vedno zamudi, zato se najprej zadere na kamionista. Ko je kamion poln, odpelje, Basiacco pa dobi 3 šolde.

## Čiki

Kadar ne pije in nič ne dela, Basiacco skozi kadi; en čik mu traja 2–4 minute. Vsake toliko te kar tako vpraša „Pa bel, coša te combini?“. Ko mu čikov zmanjka, gre s kolesom (vozniške nima več) do trafike, reče „De dejte mi ene Boss Light, prosim“ in se z novo škatlico (5 čikov) vrne. Kadi samo na poti nazaj. Če ima samo 0 ali 1 črtico energije, je preutrujen za kolo in za čike prosi Fabricia.

## Energija

Buden zdrži približno 14 ur podnevi in 7 ur ponoči, spanje ga napolni v slabi uri. Ko pade na nič, sam zaspi.

## Božičkova kapa

Prikaže se sama od 1. decembra do 6. januarja, vsako leto.

## Vreme

Gumb **Vreme v Piranu** prebere pravo napoved za jutri in pojutrišnjem z [Open-Meteo](https://open-meteo.com) (brezplačno, brez ključa). Basiacco reče:

- dež: „Doman / Dopodoman butta piova in saline!“
- sonce: „Doman / Dopodoman sol spacca piere!“

Za dež šteje: dežna ali nevihtna koda, vsaj 1 mm padavin ali vsaj 60 % verjetnost. Vse ostalo je sonce.

## Namestitev kot aplikacija

Ko je igra na GitHub Pages, odpri povezavo na telefonu:

- **Android (Chrome):** pritisni gumb **Namesti aplikacijo** na strani ali **⋮ → Namesti aplikacijo / Dodaj na začetni zaslon**.
- **iPhone (Safari):** **Deli → Dodaj na začetni zaslon**.

Basiacco dobi svojo ikono, odpre se čez cel zaslon in deluje tudi brez interneta.
## Posodobitve

Posodobitve so avtomatske. Ko na GitHub naložiš spremenjene datoteke, jih vsak telefon dobi sam, ko naslednjič odpre aplikacijo z internetom. Ni treba ničesar znova nameščati in nobene številke verzije spreminjati.
GitHub Pages potrebuje po nalaganju 1–2 minuti, da objavi spremembe. Brez interneta aplikacija deluje z zadnjo shranjeno verzijo.

## Igranje lokalno

Zaradi zvoka strani ne odpiraj z dvoklikom, ampak v tej mapi zaženi:

```
python3 -m http.server 8000
```

in odpri `http://localhost:8000`.

## Vsebina

- `index.html` – celotna igra
- `manifest.json`, `sw.js`, `icon-*.png` – da se igra namesti kot aplikacija in deluje brez interneta
- `glas_*.wav` – Basiaccov računalniški italijanski glas (tudi vreme) in rezerva za Fabricia; `ask.mp3` je pravi posnetek
- `*.mp3` – glasovi (Basiacco, Fabricio, mama) in videospot „Basiacco – Mamaaaa“ (video.mp4)
