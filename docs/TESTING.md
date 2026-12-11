# Testlog V2.1 — 27 november 2026

## Automatische controles

- `npm test`: 39 tests geslaagd in zes bestanden; de oorspronkelijke twintig tests zijn behouden.
- `npm run validate:levels`: tutorial (60 objecten), voorbeeld (114), Midnight City (63) en Deep Sea Treasure (63) geldig, inclusief bestanden, verwijzingen, spritesheets en animaties.
- `npm run build`: validatie, TypeScript en Vite-productiebundel geslaagd. Vite waarschuwt over de grote Phaser-bundel; dit is geen bouwfout.
- Git-vergelijking: tutorial.json, first-adventure.json, src/core/rules.ts, src/core/physics.ts en src/entities/player.ts ongewijzigd ten opzichte van herstelpunt `pre-v2.1-20261127`.

Gameplaytests gebruiken de echte GameScene.tick, Player en botsingscode. Rendering en audio zijn daarin testdoubles. Alle vier complete routes worden met gesimuleerde toetsstatus doorlopen, zonder teleporteren. Gerichte bouwsteentests plaatsen de speler wel bewust bij het te onderzoeken object.

Gedekt: schade, knipperende bescherming, schild, drie levens/game over, afgrond via de routes, checkpoint/respawn, sleutel/deur, kist dragen/neerzetten, alle power-ups, hartje, springveer, geheim, finish, breekbare blokken, verdwijnende platforms, bewegende platforms en projectielen. Score, records, foutbestendige opslag, sprongafstanden en registertoevoeging/verwijdering zijn regressietests.

Nieuwe tests controleren alle 33 objecttypen met onafhankelijke beeld- en botsingsmaten, behoud van spelerhitbox bij respawn, assetpaden/formats, PNG-beschadiging, sheetindeling, ontbrekende bestanden/verwijzingen/frames, eindige en herhalende animaties, lange herhalende achtergronden, beeldfallback, renderer-opruiming en alleen het geselecteerde level preloaden. Audio: bestanden laden, decodefout/404, late antwoorden na stoppen, aparte volumes, oude volume-instellingen migreren, finishgeluid, loop aan/uit, pauze en hervatten op de bewaarde positie.

De registrytest voegt 100 geldige testlevels en één fout bestand toe, controleert isolatie en verwijdert daarna een testlevel en de foutieve file. Dit zijn fetch-testdoubles; er zijn geen blijvende testkaarten.

## Daadwerkelijk gespeeld in de browser

Chromium-gebaseerde ingebouwde browser, lokale Vite-server, echte toetsen en klikken:

- Midnight City volledig uitgespeeld: 4.968 punten, 13/19 munten, 1/1 geheimen, drie hartjes en drie levens; 0:45 inclusief tijd tussen testacties.
- Deep Sea Treasure volledig uitgespeeld: 4.780 punten, 13/19 munten, 1/1 geheimen, drie hartjes en drie levens; 1:08 inclusief tijd tussen testacties.
- In beide: eigen kaart- en verhaalbeelden, makeravatars, korte intro, eigen speler en bewegende vijanden, verzamelanimaties, gelaagde achtergrond, tegels, decor, sleutel, deur, checkpoint, stekels, bewegende brug, schild, geheime doorgang, bonus en eigen voltooiingsbeeld.
- Oude tutorial opnieuw gestart: lopen, springen, acht munten en pauze. Oud voorbeeld opnieuw gestart: lopen, springen, munten, schade en vijandstomp. Hun volledige routes zijn aanvullend automatisch getest.
- Wisselen van demo naar demo naar voorbeeld naar tutorial; één actieve game. Voltooid-markeringen en records zichtbaar in het menu.
- Pauze, instellingen, afzonderlijke volumeaanpassing en hervatten. Normale gameconsole zonder errors/warnings tijdens deze controles.

De oude browserronde vóór V2.1 had de tutorial al volledig uitgespeeld, met 5.098 punten, 13/23 munten, één vijand, één geheim en drie levens. Herladen en blijvende records werden toen gecontroleerd. Dat is historisch bewijs; de V2.1-browsertests hierboven zijn een aparte ronde.

## Lokale render- en audiometing

Met `tests/browser-check.html` draait de echte Phaser-renderer op 960×540. Vier runs van acht seconden, daarna twee runs van drie seconden met bewust defecte assets. Na de eerste 30 frames worden frameduur en updatekosten gemeten. Deze testpagina en testcode worden niet door de productie-entry geïmporteerd en staan niet in dist.

| Run | Gemiddelde FPS | 95e percentiel frameduur | 95e percentiel update/render-aansturing |
|---|---:|---:|---:|
| Tutorial | 60 | 16,67 ms | 0,8 ms |
| Voorbeeld | 60 | 16,67 ms | 0,7 ms |
| Midnight City | 60 | 16,69 ms | 2,6 ms |
| Deep Sea Treasure | 60 | 16,69 ms | 2,0 ms |
| Ontbrekende bestanden | 60 | 16,68 ms | 2,2 ms |
| Beschadigde bestanden | 60 | 16,68 ms | 2,3 ms |

Dit is een korte meting op de beschikbare computer/browser. Het bewijst geen 60 FPS op iedere gemiddelde schoollaptop, geen langdurige geheugentest en geen goede prestaties bij 4.000 bewegende objecten. De updatekolom meet JavaScript, niet afzonderlijk de volledige GPU-tijd. De schermverversing begrenst de waargenomen FPS.

De browser decodeerde alle zes eigen audiobestanden van de twee normale demo's succesvol. Bij zowel het ontbrekende als het beschadigde testbestand bleef de basisheld zichtbaar, liep de simulatie verder en bleef gegenereerde audio beschikbaar. De console meldde de verwachte asset/decodefouten. Geen vastloper. De Vite-server levert bij sommige ontbrekende URL's HTML terug; ook die decodefout werd afgevangen. Echte HTTP-404-afhandeling is aanvullend met een testdouble gecontroleerd.

Na elk van de zes runs waren nul gamecanvassen over. Dit controleert DOM-opruiming; timers, bronnen en teksturen worden ook via unit-tests gecontroleerd. Het is geen heap-profiel.

Herhalen:

```sh
npm run qa:fixtures
npm run dev -- --port 5176
```

Open `/tests/browser-check.html` en klik **Start controle**. Na afloop:

```sh
npm run qa:clean
npm run build
```

De tijdelijke corrupte bestanden zijn na de uitgevoerde meting verwijderd. Validatie/build weigert publicatie zolang public/assets/qa-local bestaat. De twee QA-gevallen staan nooit in het levelregister.

## Grenzen en resterende aandachtspunten

- Audio-decode, afspelen en lifecycle zijn getest; de muzikale kwaliteit is niet door luisteren beoordeeld. Demo's gebruiken WAV. MP3/OGG zijn schema-/codeondersteuning, geen afzonderlijk afgeluisterde browserfixtures. Codec-ondersteuning kan per browser verschillen.
- Geen afzonderlijke Firefox-/Safari-installaties en geen tweede fysieke schoollaptop getest.
- Willekeurige nieuwe kunst vereist controle op uitstraling en passend contactgebied. Validatie bewijst geen speelbaarheid of veilige bewegingsbaan.
- Geen zwemmen, verticale camera, video-intro, uploadeditor of nieuwe vijand-AI toegevoegd.
- De Phaser-productiebundel blijft ongeveer 1,6 MB ongecomprimeerd / 373 kB gzip, naast lokale fonts en levelassets. Grote beelden/audio laden per level, kaartbeelden kunnen al in het menu laden.

## V2.2 — 27 november 2026

De bovenstaande V2.1-resultaten zijn historisch. V2.2 voegt zwemmen en andere bouwstenen toe.

- `npm test`: 61 geslaagde tests, 7 bestanden. 22 gerichte tests voor alle twaalf nieuwe typen, triggerkoppelingen, kistplaat/deur, liften, ladders, water/zuurstof, oppervlakken, zones, geheime poorten, lusbeveiliging, instorten, gooien, schatkisten, NPC-beloningen/ontvangst, pauze/reset/opruiming en veilige botsingen.
- Alle vier bestaande levels worden in gameplaytests van start tot finish gespeeld met gesimuleerde toetsen, zonder verplaatsingshook. De gerichte mechaniektests plaatsen de speler wel bij een specifieke testopstelling; die tests zijn geen volledige speelroute.
- Registertest laadt 100 levels, isoleert een fout bestand en verwijdert een tijdelijke toevoeging. Publiek register blijft vier levels.
- `npm run build`: levelvalidatie, TypeScript en Vite geslaagd. Bundel circa 1,62 MB / 381 kB gzip; bekende chunkwaarschuwing.
- Git-vergelijking met herstelpunt: public/levels, public/assets, src/core en src/entities ongewijzigd.

### Werkelijke browsertests

Lokale echte Phaser-game via `/tests/building-lab.html`, met toetsen en stationkeuze:

- Kist opgepakt, op plaat neergezet: plaat actief en deur open.
- Ladder met ↑ beklommen: y 450 naar 304, klimstand actief.
- Water met stroming en ↓: zwemstand actief, zuurstof liep terug en verdween na verlaten van de zone.
- Geheime poort heen én terug met ↑; eenmaal beloning voor poort en aparte geheime ruimte.
- NPC toont eigen figuur en zichtbare tekstballon. Na tweede zin sleutel ontvangen.
- Schakelaar start meerpuntslift. Pauze bevriest positie ondanks toetsinvoer; herstart herstelt beginstand.
- Windzone verplaatst speler en routeplatform beweegt onafhankelijk.
- Gedragen kist met ↓ + Spatie naar vijand gegooid: 200 punten.
- Schatkist geopend: drie munten, bonus en schild ontvangen; apart geheimgebied telt ook mee.
- Geen JavaScript-consolefouten tijdens deze interacties.

Dit zijn gerichte browserproeven. De automatische tests dekken daarnaast randgevallen en overige instellingen; niet iedere mogelijke combinatie is handmatig gespeeld. Geen nieuwe browser-/hardwareprestatiemeting voor V2.2 en geen garantie voor het maximum van 4.000 objecten. De tijdelijke testpagina en fixture staan buiten de productie-entry en het publieke register.

### Volledige V2.2-labroute en hoofdmenu

Daarna is het interne lab in de echte browser van begin tot finish uitgespeeld, zonder stationwissel of debugverplaatsing. De spelpoorten zijn wel gebruikt. Eindresultaat: 4.986 punten, 4 munten, 3 geheimen, 3 hartjes en 3 levens; circa 159 seconden inclusief observatiepauzes. Doorlopen: kistplaat/deur, werpgebied, water met stroming, ijs/modder/transportband/veer, zones, geheime en automatische poort, platform op gewicht, instortende brug, handbediende lift, NPC-sleutel en deur, sleutel inleveren, tijdelijke schakelaar, permanente schakelaar, beloningskist en finish. Niet iedere optionele route is in deze ene run benut; losse stations en automatische tests vullen dat aan.

De hoofdgame is apart geopend: tutorial gestart, lopen/springen, vijf munten/500 punten en Escape-pauzemenu gecontroleerd. Geen consolefouten. Een testlabweergave na ontwikkelherladen reageerde tijdelijk niet op toetsen; na een schone paginaherlading werkte de volledige route. Dit is geen waargenomen fout in de productieflow. De testlab-HUD is aangepast zodat de finishmelding niet door de laatste HUD-update verdwijnt.

## V2.3 – 28 november 2026

76 automatische tests geslaagd. Alle vier eerdere levels zijn volledig uitgespeeld met gesimuleerde toetsen. De nieuwe integratietests gebruiken echte simulatiestappen en plaatsen de speler gericht bij de testobjecten. Ze controleren het volledige eindbaasgevecht met drie treffers, fasewisseling, een blokkade vóór de doelen, een checkpoint en levensverlies, plus een eenmalige eindscore. De zeven basisbewegingen en de zes extra gedragingen zijn getest, waaronder een vliegende schutter en een achtervolger die zich verstopt. Ongeldige combinaties en doelverwijzingen zijn afgewezen.

Levelvalidatie, TypeScript en de productiebuild slagen voor vijf levels. Vite meldt de bestaande waarschuwing voor de grote Phaser-bundel. Het eindbaasgevecht is automatisch getest, niet handmatig in een browser uitgespeeld.

## V2.4 – 28 november 2026

83 automatische tests in 8 bestanden. De vier bestaande routes zijn volledig uitgespeeld in simulatie. De Kristalwerkplaats is getest met gerichte spelstappen, inclusief het volledige baasgevecht en de finish. Nieuwe controles dekken de camera, botsingen bij hoge snelheid, checkpoints op dezelfde X, herstel van een geblokkeerd punt, behoud van een neergezette kist en opruimen na een fout in een mechaniek.

Echte browser via de bouwersmodus. Alle vijf levels gestart met de echte renderer en audio-engine. Gemeten na start, circa 2,2 seconden per scène. De hoge testwereld is apart bestuurd met vrij vliegen, een ingestelde positie en herstart bij het bovenste checkpoint. Camera Y ging van 1660 naar 670 en daarna naar 484. Hitboxes stonden bij die bediening aan. Tijdens de meetreeks stond de overlay uit.

| Wereld | Objecten | Start ms | p95 frame ms | p95 update ms |
|---|---:|---:|---:|---:|
| Tutorial | 60 | 150 | 16,64 | 1,40 |
| Eerste avontuur | 114 | 205 | 16,64 | 1,60 |
| Midnight City | 63 | 348 | 16,66 | 3,40 |
| Deep Sea Treasure | 63 | 349 | 16,65 | 2,20 |
| Kristalwerkplaats | 14 | 166 | 16,65 | 0,70 |
| Hoge testwereld | 1.118 | 181 | 16,64 | 5,50 |

Bij alle wissels één actief canvas en geen JavaScript-consolefouten. Deze korte meting gebruikt een lokale ontwikkelserver. De twee beeld- en audiodemo's zijn gestart, maar V2.4 heeft audio niet opnieuw afgeluisterd of afzonderlijk gedecodeerde bestanden geteld. Er was geen heap-profiel. Het aantal actieve canvassen is alleen een controle op zichtbare opruiming. Geen volledige handmatige speelronde van de vijf levels in deze V2.4-browsertest. Testresultaten uit eerdere versies blijven historisch.

## V2.5 – 28 november 2026

101 automatische tests in 9 bestanden. De vier V2.1-werelden zijn weer van start tot finish doorgelopen met gesimuleerde toetsen. De Kristalwerkplaats is getest met gerichte spelstappen voor de drie doelen, checkpoint, het volledige eindbaasgevecht, de fasewisseling, het eenmalige scoremoment en de finish. De nieuwe tests controleren alle zestien zonebestanden, veilige starts, een schone reset, alle 47 objecttypen samen, afwezigheid van verplichte tijdslimieten en herhaald terugkeren zonder levens af te schrijven. De bestaande automatische tests voor records, assets, fysica en V2.2-bouwstenen zijn opnieuw gedraaid.

### Echte browser

- Startscherm geopend en de Playground-knop gebruikt. Informatiekaart opengeklapt en de vijf kaartonderdelen gecontroleerd.
- Alle zestien zones geopend via hun eigen knop. Iedere zone toonde één canvas en onbeperkte levens. Via het vaste menu teruggegaan.
- Doelzone met toetsen afgerond. De eerste finish meldde twee ontbrekende doelen. Drie munten gepakt, de schakelaar geactiveerd en de finish bereikt. Herstart zette de doelen terug op nul.
- Recordlijst na oefenen bevatte alleen de vijf reguliere levels. De oefenfinish gebruikt een eigen resultaatvenster zonder opslaan.
- Waterroute met toetsen doorkruist en de zuurstofmeter in het diepe bad gezien. Ladder beklommen en verticale camera gezien. Schade, pauzemenu en terugkeer na levensverlies in de baaszone gecontroleerd. De baaszone is niet handmatig uitgespeeld.
- Lokale bouwersmodus gestart en bij het bovenste checkpoint herstart. Geen JavaScript-consolefouten.

### Prestatiemeting

Echte Phaser-renderer in de lokale browser. Circa 2,2 seconden per wereld vanaf de start, circa 132–135 frames per meting. Eén actief canvas na iedere wissel.

| Wereld | Objecten | Start ms | p95 frame ms | p95 update ms |
|---|---:|---:|---:|---:|
| De Proeftuin | 60 | 131 | 16,63 | 1,60 |
| First Adventure | 114 | 150 | 16,63 | 1,90 |
| Midnight City | 63 | 216 | 16,65 | 3,20 |
| Deep Sea Treasure | 63 | 198 | 16,65 | 3,30 |
| De Kristalwerkplaats | 14 | 188 | 16,65 | 1,30 |
| Hoge testwereld | 1.118 | 192 | 16,64 | 5,50 |

Dit is geen langdurige geheugentest of meting op een tweede schoollaptop. Niet ieder zoneonderdeel is handmatig uitgespeeld. De productiebuild bevat de Playground, maar geen lokale bouwerspagina, stresswereld of testlab. De bestaande Vite-waarschuwing voor de grote gamebundel blijft staan.

## Pilot Angry Ants – 29 november 2026

- De automatische route gebruikt normale gesimuleerde toetsen van start tot finish, zonder teleport of geheime kamer. Ze controleert 30–60 seconden speeltijd, lijm → karton → plakband, precies één schudmoment en opruiming van het effect.
- Een gerichte integratietest controleert de geblokkeerde finish, materiaalvolgorde, beide checkpoints, behoud van materialen bij levensverlies, sterwerking, het afbreken van schudden bij levensverlies en heen/terug via de geheime poorten.
- Echte browser: openingssprong en eerste traject met toetsen gespeeld en respawn gecontroleerd. Met de bouwersmodus de drie materialen opgepakt, de handwaarschuwing gerenderd en daarna naar de gerepareerde scheur gelopen. De selfiepose was zichtbaar. Geen consolefouten. De volledige route is in simulatie getest; de browsercontrole was gericht, met positiekeuze voor het late traject. Muziek en WAV-bestanden zijn niet subjectief afgeluisterd.
- Het portret opent via ↑ en de poort via een tweede ↑. De finish toont een gerepareerde scheur en selfie; er is geen afzonderlijke aanbrengscène. De vuurkaart gebruikt het bestaande stergedrag, één HP per geldige treffer. Illustraties en namen zijn merkloos. De drie materialen gebruiken bestaande bonusitems en geven elk 500 punten.

## 2026-12-11 — Jaap en Thomas: voedselafval (lokale preview)

Levelvalidatie voor zeven levels, 112/112 automatische tests en productiebuild geslaagd. Negen nieuwe tests: vijf volledige invoersimulaties inclusief herstel bij beide checkpoints en voor/na boterhaminlevering; vier geïsoleerde interactie-/schade-/vijandtests. Hoofdroute 30,95 seconden. Tijdelijke registertoevoeging en verwijdering beide gevalideerd. Bestaande engine, assets en spelregels ongewijzigd. Browserrun, audio in browser, vijf screenshots en vergelijking met ontwerpbeelden nog NIET uitgevoerd: lokale browsertoegang ontbreekt en ontwerpafbeeldingen zijn niet aangeleverd. Details en beperkingen: [realisatieverslag](JAAP_THOMAS_REALISATIE.md). Niet gepubliceerd.
