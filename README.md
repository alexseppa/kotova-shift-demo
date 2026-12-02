# Kotova – Työnjohto (Minidemo siivousvuorojen toiminnanohjaukseen)

Selaimessa toimiva minidemo, joka helpottaa siivousyrityksen päivittäistä työnjohtoa ja äkillisten poikkeustilanteiden (sairauspoissaolot ja avoimet kiireelliset vuorot) hoitamista.

- Live-demo: https://kotova-shift-demo.vercel.app/

## Ratkaistu ongelma ja toteutettu työnkulku

Siivousalan päivittäisessä työnjohdossa tyypillinen ja kiireellinen ongelma on äkillinen sairauspoissaolo tai miehittämätön vuoro kohteessa, joka voi vaatia tiettyjä pätevyyksiä (esimerkiksi turvaselvitys, ajokortti tai yhdistelmäkoneen käyttötaito). Väärän sijaisen lähettäminen kohteeseen aiheuttaa viivästyksiä tai estää työn tekemisen kokonaan.

### Kokeiltava työnkulku ja poikkeustilanteen käsittely

Päivän ja tulevien kohteiden yleisnäkymä: Työnjohtaja näkee vuorot, päivämäärät, kellonajat, osoitteet, kohteen pätevyysvaatimukset sekä vuoron tilan (kiinnitetty siivooja vs. kiireellinen avoin vuoro).
Poikkeustilanteen luominen (sairauspoissaolo): Varatusta vuorosta voi klikata Ilmoita sairauspoissaolo, jolloin vuoro vapautuu ja muuttuu punaiseksi kiireelliseksi (Tuuraaja puuttuu). Demossa on lisäksi valmiiksi yksi avoin vuoro (Terveyskeskus Hakunila), jolla sijaisvalintaa voi kokeilla heti.
Sopivan sijaisen etsiminen ja kiinnittäminen: Klikkaamalla Etsi tuuraaja avautuu *Sijaisjärjestely*-paneeli, joka näyttää valitun kohteen tiedot ja arvioi työntekijät aktiivisuuden sekä vaadittujen pätevyyksien perusteella. Jos työntekijä ei täytä vaatimuksia (esim. sairaus tai puuttuva pätevyys), syy näytetään suoraan kortissa ja valintapainike on estetty.
Demodatan nollaus: Yläpalkin *Nollaa demodata* -painike palauttaa alkuperäisen esimerkkidatan nopeaa uudelleenkokeilua varten.

---

## Tärkeimmät tekniset valinnat
Teknologiat: Next.js 16 (App Router, Turbopack), React 19, TypeScript 5, Tailwind CSS 4, Lucide-ikonit ja Vitest yksikkötesteihin.
Liiketoimintalogiikan eriyttäminen: Sijaisen sopivuuslogiikka (`src/lib/matchCleaners.ts`) on eriytetty puhtaaksi TypeScript-funktioksi käyttöliittymästä (`src/app/page.tsx`) ja tyypeistä (`src/types/index.ts`).
Kevyt, kirjautumisvapaa demotila: Vuoro- ja henkilöstödata (`src/lib/seed.ts`) hallitaan selaimen muistissa Reactin tilalla, jotta demoa voi kokeilla välittömästi ilman tietokanta-asennuksia tai tunnuksia.

### Projektin rakenne

```text
src/
├── app/
│   ├── layout.tsx           Sivun perusrakenne, kieli (fi) ja metadata
│   ├── page.tsx             Työnjohdon päänäkymä ja sijaisjärjestelypaneeli
│   └── globals.css          Tailwind CSS -tyylit
├── lib/
│   ├── matchCleaners.ts     Sijaisen sopivuus- ja pätevyystarkistuslogiikka
│   ├── matchCleaners.test.ts  Yksikkötestit sopivuuslogiikalle (Vitest)
│   └── seed.ts              Kuvitteelliset esimerkkisiivoojat ja -vuorot
└── types/
    └── index.ts             TypeScript-tyypit (Qualification, Cleaner, Shift)
```

---

## Paikallinen käynnistysohje

### Vaatimukset

- Node.js `22.12+` (tai `24+`) ja npm

### Asennus ja käynnistys

```bash
npm install
npm run dev
```

Avaa selaimessa [http://localhost:3000](http://localhost:3000).

### Muut komennot

```bash
# Yksikkötestit (kertaluonteinen ajo)
npx vitest run

# Yksikkötestit (watch-tila kehitykseen)
npm test

# Linttaus
npm run lint

# Tuotantobuild
npm run build
```
## Testaus

Automaattiset yksikkötestit (Vitest): Tiedosto `src/lib/matchCleaners.test.ts` testaa `findAvailableSubstitutes`-funktion keskeiset säännöt:
Työntekijä merkitään sopivaksi (`isMatch: true`), kun kaikki vaaditut pätevyydet täyttyvät ja työntekijä on aktiivinen.
Puuttuvat pätevyydet listataan oikein ja valinta estetään (`isMatch: false`), jos jokin vaatimus puuttuu.
Ei-aktiivisen (esim. sairaan) työntekijän valinta estetään, vaikka pätevyydet täyttyisivät.
Tekniset tarkistukset: Varmistettu `npx tsc --noEmit`, `npm run lint` ja `npm run build`.
Manuaalinen testaus: Kokeiltu selaimessa avoimen vuoron täyttäminen, sairauspoissaolon ilmoittaminen, sijaisen valinta, paneelin sulkeminen sekä demodatan nollaus.

## Tiedossa olevat rajaukset ja jatkokehitysideat

Minidemo on rajattu yhteen selkeään työnjohdon ydinpolkuun. Keskeisimmät tunnistetut keskeneräiset asiat ja seuraavat jatkokehitysaskeleet:

Sairastuneen työntekijän statuksen päivittäminen: Tällä hetkellä *Ilmoita sairauspoissaolo* vapauttaa kyseisen vuoron kiireelliseksi, mutta ei vielä päivitä työntekijän omaa tilaa (`status: 'sick'`) tai vapauta hänen muita saman päivän vuorojaan. Tämän vuoksi juuri sairaaksi ilmoitettu henkilö näkyy vielä sijaislistalla, kunnes henkilöstötila kytketään mukaan `reportSick`-toimintoon.
Päällekkäisten vuorojen tarkistus (tuplabuukkauksen esto): `findAvailableSubstitutes` tarkistaa tällä hetkellä työntekijän aktiivisuuden ja pätevyydet, muttei vielä vertaa saman päivän päällekkäisiä kellonaikoja tai siirtymäaikoja kohteiden välillä.
Pysyvä tallennus ja monikäyttäjyys: Tila säilyy vain selaimen muistissa. Tuotantoversiossa tarvittaisiin tietokanta, autentikointi sekä reaaliaikainen päivitys usean työnjohtajan välillä.
