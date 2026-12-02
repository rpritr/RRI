# Starter — teden 1

Minimalna igriva osnova za **P16 Razvoj računalniških iger**.

## Kaj že dela

- Temno platno (Canvas), centrirano na strani
- Modri pravokotnik = igralec
- Premikanje: **W A S D**
- Game loop z `requestAnimationFrame` in delta time
- Igralec ne gre čez rob platna

## Zagon

Odpri `index.html` v brskalniku. Strežnik ni potreben: skripte niso moduli, slike pa so navadne relativne poti.

## Datoteke

| Datoteka | Namen |
|----------|--------|
| `index.html` | stran + canvas |
| `style.css` | centiranje, temno ozadje |
| `js/config.js` | konstante igralca |
| `js/world.js` | stanje igre in platno |
| `js/input.js` | branje tipk |
| `js/player.js` | ustvarjanje in premikanje igralca |
| `js/render.js` | risanje igre |
| `js/game.js` | glavna zanka igre |
| `assets/` | prazno v tednu 1; sprite/zvok v **projektni fazi** (glej `../projekt/`) |

Tedni 2–8 nadgrajujejo **tvojo kopijo** te mape, ne predmetni `starter/` na GitHubu. Pregled: [`../TEDENSKI-NACRT.md`](../TEDENSKI-NACRT.md), vaje: [`../lab02/`](../lab02/) … [`../lab08/`](../lab08/).

## Naloga tedna 1

1. Zaženi igro in preveri WASD ter sprint s tipko Shift.
2. Oglej si datoteke v `js/` in preveri premikanje igralca.
3. Izpolni osnutek GDD: `../docs/GDD-predloga.md` (Zombie Survival ali Dungeon Escape).
4. (Opcijsko) spremeni barvo ali hitrost igralca — in v enem stavku razloži, *kaj* si spremenil.

## Priprava na teden 2

- Kje v kodi bi dodal sovražnika (`x, y, w, h`)?
- Uredi si Git: prvi commit “teden 1: starter teče”.

Več: `../TEDENSKI-NACRT.md`, `../DIDAKTIKA-AI.md`.
