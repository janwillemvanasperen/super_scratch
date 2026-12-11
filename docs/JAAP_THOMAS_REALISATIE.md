# Escape from overtollig voedselafval — realisatieverslag

11 december 2026. Status: geïmplementeerde lokale preview; nog niet gereed voor definitieve acceptatie/publicatie.

| Onderdeel | Resultaat |
|---|---|
| Makers | Jaap en Thomas |
| Level-ID | `jaap-thomas-voedselafval` |
| Versie | 1 |
| Branch | `level/jaap-thomas-voedselafval` |
| Baserevisie | `a6ca375` |
| Level | `public/levels/jaap-thomas-voedselafval/level.json` |
| Assets | `public/assets/jaap-thomas-voedselafval/` |
| Lokale preview | http://127.0.0.1:5173/ — kies het level van Jaap en Thomas in het avonturenmenu |
| Nieuwe geprogrammeerde mechanismen | 0; uitsluitend bestaande enginebouwstenen |
| Gemeten duur | 30,95 seconden in volledige invoersimulatie; geen handmatig gemeten browserduur |
| Publicatie | Niet gepusht of gepubliceerd |

## Bouwpakket, haalbaarheid en bouwvoorstel

De aangeleverde tekst is ongewijzigd bewaard in `public/levels/jaap-thomas-voedselafval/BOUWOPDRACHT.txt`. Ontwerpafbeeldingen zijn niet aangeleverd. De tekst schrijft vijf momenten, twee checkpoints, drie vijandsoorten, een optionele bonusruimte en een boterham/tosti-ijzerpuzzel voor. De bestaande V2.5-code ondersteunt camera-as `both`, vliegende achtervolgers, schutters, draagbare kisten met eigen uiterlijk, NPC-ontvangst en blijvend geopende deuren. Geen wijziging van besturing, score, levens of records nodig.

Voorstel uitgevoerd: één oplopende koelkastwereld van 5700 × 1800 pixels, met melkpakken/potten, bewegende kaasplanken boven smurrie, een afzonderlijke groentelade als bonusruimte, een schietend schimmelmonster en een laatste klim om de boterham te halen. De speler draagt de boterham terug naar het tosti-ijzer. Platformstappen zijn circa 55–65 pixels hoog; onderlinge horizontale gaten circa 20–30 pixels. De laatste klim geeft een succesvolle hoofdroute binnen de gewenste 30–60 seconden.

## Route en herstel

1. Verhaalbeeld en korte animatie: koelkast gaat open, leerling wordt naar binnen getrokken. Veilige start op onderste plank (80,1610).
2. Klim vanaf x=420 via melkpakken en potten langs broodspook. Checkpoint 1 op de plank bij x=1440, respawn (1485,1220).
3. Zes verticaal bewegende kaasplatforms over smurrie; kaasgeest achtervolgt horizontaal en zweeft. Achter het brood bij (2220,960) ligt de doorgang naar de optionele lade. Terugportaal brengt de speler naar (2240,960). Jaap en Thomas bevrijden met ↑. Checkpoint 2 bij x=2800, respawn (2845,870).
4. Verder omhoog langs het schimmelmonster. Het schiet gerichte groene projectielen; verslaan is niet verplicht. Platforms leiden bovenlangs naar de bovenste plank.
5. Neem de boterham op de bovenste rechtertrap mee met ↓. Loop terug naar het tosti-ijzer bij x=4160; druk ↑. De boterham wordt verbruikt en de deur bij x=5430 gaat open. Finish bij x=5530. Het voltooiingsbeeld toont het besmette lokaal en de docent als schimmelmonster.

Na verlies bij checkpoint 1 of 2 wordt dezelfde vervolgroute gebruikt. Tijdens dragen gaat de boterham terug naar zijn oorspronkelijke plaats; opnieuw ophalen blijft mogelijk. Na inleveren blijft de deur open, de boterham verbruikt en de finishvoorwaarde voldaan. De bonusruimte is niet nodig voor voltooiing.

## Beelden, animatie en audio

Eigen procedurele spritesheets voor leerling, brood, kaasgeest, schimmelmonster, potten, slijm, lamp en checkpoint. Drie parallaxlagen plus gameplay en bewegende decoratie vormen de vijf beschreven lagen. Decoratie heeft geen botsing. Melkdruppels bewegen op en neer; potten wiebelen, lampen flikkeren, schimmel schuift en broodresten springen uit hun positie. Eigen gesynthetiseerde WAV-muzieklus en blub-/kraak-/spettereffecten; notenreeks blijft terugval.

De twee uitgewerkte kaart-/eindillustraties zijn met ingebouwde image_gen gemaakt. Bestanden en exacte prompts staan in de eigen assetmap. De overige pixelart is reproduceerbaar met `node scripts/generate-voedselafval.mjs`. De generator behoudt de geïllustreerde bestanden. Geen gekopieerde gamefiguren.

## Testbewijs

Eindcontrole: `npm run validate:levels` geslaagd voor alle zeven geregistreerde levels; `npm test` 112/112 tests geslaagd; `npm run build` geslaagd (TypeScript en Vite). Alleen de bestaande waarschuwing voor de grote Phaser-bundel. Tijdelijke registertoevoeging met een eigen proef-ID gevalideerd en daarna verwijderd; het herstelde register opnieuw gevalideerd. Geen tijdelijke testkaart achtergebleven. De bestaande vijf volledige gameplay-invoersimulaties en alle overige regressietests slagen. Geen engine- of regelwijzigingen.

`tests/voedselafval.test.ts` bevat negen tests. Vijf volledige runs gebruiken uitsluitend de normale invoervelden links/rechts/springen/interactie/oppakken. Ze wijzigen geen spelerpositie of onkwetsbaarheid. In vier herstelruns wordt eenmaal expliciet `loseLife()` aangeroepen om het vervolg te toetsen.

| Volledige invoersimulatie | Duur | Resultaat |
|---|---:|---|
| Vanaf start | 30,95 s | Finish; 3 levens, 3 hartjes |
| Verlies bij checkpoint 1 | 30,96 s | Finish; 2 levens |
| Verlies bij checkpoint 2 | 30,96 s | Finish; 2 levens |
| Verlies tijdens dragen | 40,94 s | Boterham opnieuw gehaald; finish |
| Verlies na inleveren | 36,52 s | Uitgang blijft open; finish |

Vier geïsoleerde tests zetten de speler bewust op een testlocatie. Deze bewijzen specifieke interacties, niet een volledige speelroute: bonusruimte heen/terug, twee bevrijdingen en geen dubbele beloningen; weigering zonder boterham/finishvoorwaarde/verbruik na dood; smurrieschade/onkwetsbaarheidsvenster/game-over; patrouille/achtervolging/projectielen.

Gevonden en opgelost: de oorspronkelijke route duurde slechts 19,87 s; extra boterhamklim toegevoegd. Checkpoint 1 kon tijdens een sprong worden overgeslagen; activeringsgebied vergroot. De testbesturing sprong na inleveren niet opnieuw na een respawn; testbesturing gecorrigeerd. De Playground-regressie verwachtte exact zes registerregels; de nieuwe zevende regel is toegevoegd aan die verwachting.

## Openstaande acceptatie en kwaliteitsbeoordeling

Er is nog geen volledige browserrun met normale toetsen uitgevoerd. De ingebouwde browser gaf `net::ERR_CONNECTION_TIMED_OUT` op de lokale URL. De lokale Firefox-tool meldde `Computer Use was not approved to use Firefox`; toegang is gevraagd. Geen alternatieve automatisering gebruikt om die beperking te omzeilen.

De gevraagde vijf gameplay-screenshots zijn daarom nog niet gemaakt. Kaartillustraties zijn geen gameplay-screenshots. Te fotograferen: onderste introductieplank; eerste broodspook/checkpoint; smurrie met kaasgeest; baas; tosti-ijzer en geopende uitgang. Extra opname van de bonusruimte is wenselijk.

| Criterium | Voorlopige beoordeling | Concrete onderbouwing / ontbrekend bewijs |
|---|---|---|
| Vormgeving | Niet definitief te beoordelen | Eigen sprites en lagen aanwezig; kaart/eindillustratie bekeken, gameplay-compositie en overlap nog niet visueel beoordeeld |
| Speelervaring | Niet definitief te beoordelen | Hoofdroute 30,95 s en herstelroutes slagen; menselijke beoordeling van Hard, timing en leesbaarheid ontbreekt |
| Verhaal | 4/5 voorlopig | Vijf momenten, optionele bevrijdingen, toasterpuzzel en besmette docent verwerkt; intro blijft eenvoudiger dan de kaartillustratie |
| Techniek | Niet definitief te beoordelen | Invoersimulaties/interactietests slagen; browseraudio, pauze/herstart, record na refresh en levelwissel van dit level nog niet getest |
| Ontwerpovereenkomst | Niet te scoren | Tekst gevolgd; aangeleverde ontwerpafbeeldingen ontbreken |

Er wordt geen algemene score van minimaal 4/5 geclaimd. Belangrijkste resterende risico's: samenhang tussen eenvoudige in-game sprites en gedetailleerde illustraties, leesbaarheid van vijf visuele lagen, moeilijkheid voor nieuwe spelers, browseraudio en bediening van bonusdoorgang/toaster. De zwevende kaasgeest volgt de speler horizontaal; zijn hoogte beweegt volgens het ingebouwde zweefpatroon. De animatie van melkdruppels is cyclisch in beide richtingen. Dit zijn technische uitwerkingen binnen bestaande bouwstenen.

De laatste gebruikersopdracht beperkt deze uitvoering tot dit ene level. De negen andere duo's zijn niet gebouwd. Definitieve publicatie blijft geblokkeerd tot ontbrekende controles zijn uitgevoerd en de gebruiker goedkeurt.
