# Separationslabbet – filtrera, destillera och analysera

Separationslabbet – filtrera, destillera och analysera is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://separationslabbet.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/separationslabbet

> Separera blandningar och analysera ämnen i kemi åk 7–9: filtrering, siktning, magnet, dekantering, indunstning och destillation, plus fällning, kromatografi, kalkvatten och pH-papper. Frågorna läses upp med förinspelad röst.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Separera blandningar och analysera ämnen i kemi åk 7–9: filtrering, siktning, magnet, dekantering, indunstning och destillation, plus fällning, kromatografi, kalkvatten och pH-papper. Frågorna läses upp med förinspelad röst.

![Separationslabbet – filtrera, destillera och analysera](public/kort.png)

**Spela:** https://separationslabbet.skolappar.org · **På Skolappar:** [skolappar.org/app/separationslabbet](https://www.skolappar.org/app/separationslabbet) · öppen källkod (MIT)

## Om appen

Separationslabbet tränar separations- och analysmetoder i kemi åk 7–9. Eleven läser frågan (och kan lyssna på den) och trycker på den metod som passar. En scen ritas i koden per nivå: en bägare med sand i vatten, verktygen tratt–magnet–sikt och tre provrör med fällning, filtrat och kromatografiremsa.

Nivå 1 Välj metod: sand i vatten (filtrering), järnfilspån i sand (magnet), grus och sand (siktning), saltlösning (indunstning), olja och vatten (dekantering). Nivå 2 Så fungerar det: vad stannar i filterpapperet, vad händer med ångan i en destillation, varför dras järn men inte sand till magneten, vad ligger kvar när vattnet dunstat bort, varför häller man försiktigt vid dekantering. Nivå 3 Analys: vit fällning av silverklorid, kalkvattenprovet för koldioxid, kromatografi, pH-papper och varför man filtrerar vatten vid rening.

15 uppgifter i tre nivåer. Rätt svar ger en stjärna och en förklaring som både skrivs och läses upp; ett fel kostar ingen stjärna, eleven får en ledtråd och efter två försök pulserar rätt kort. Alla repliker är förinspelade (rösten omni), appen använder ingen talsyntes och fungerar med ljudet avstängt. Inga konton, ingen reklam, inga länkar ut och inga uppgifter om barn.

## Läroplanen

Separationslabbet följer Lgr22 och tränar det här centrala innehållet:

- **Kemi, åk 7–9 – Kemin i naturen, i samhället och i människokroppen:** Separations- och analysmetoder, till exempel filtrering, fällning, pH-mätning och identifikation av ämnen. (KE.7-9.1.2)

## Om Skolappar

Separationslabbet är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Separationslabbet körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
