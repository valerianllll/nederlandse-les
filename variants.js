// Two parallel item forms. Each row has question | correct answer | three distractors.
// The topic and four-language explanation of the original item carry over because
// both forms test the same rule, expression, or source-text/audio fact.
// Rows are in exactly the original order; reading and listening use the original sources.
const VARIANT_ROWS = [
`Mijn ouders … al jaren in een rustig dorp.|wonen|woont|woon|gewoond
Morgen … ik om zeven uur naar mijn werk.|ga|ik ga|gaan|gaat
Anna heeft twee dochters. … dochters zitten op school.|Haar|Zijn|Hun|Ons
Ik neem … koffie. Ik wil liever water.|geen|niet|niets|niemand
Kies de juiste zin.|Wij moeten morgen werken.|Wij moeten morgen werkt.|Wij morgen moeten werken.|Wij moeten werken morgen niet.
Op mijn bureau ligt een boek. … boek is nieuw.|Het|De|Een|Die
Ik voel me al dagen ziek. Ik bel de … voor een afspraak.|huisarts|tandarts|kapper|bakker
De winkel blijft vandaag gesloten. Wat betekent dat?|Je kunt niet in de winkel kopen.|De winkel heeft korting.|De winkel is druk.|De winkel blijft langer open.
Buiten is het erg koud. Ik trek mijn warme … aan.|jas|bril|horloge|handdoek
We hebben bijna geen eten meer. We gaan boodschappen …|doen|nemen|geven|maken
De trein vertrekt om negen uur en komt om half tien aan. Hoeveel minuten duurt de reis?|Dertig minuten.|Vijftien minuten.|Zestig minuten.|Vijfenveertig minuten.
Kunt u dat nog een keer zeggen? Kunt u het …?|herhalen|bestellen|betalen|ophalen
Hoe laat gaat Supermarkt De Markt op zaterdag dicht?|Om zes uur 's avonds.|Om vijf uur 's avonds.|Om acht uur 's avonds.|Om negen uur 's ochtends.
Wanneer hoef je in de supermarkt niet voor de koffie te betalen?|Maandag.|Vrijdag.|Zaterdag.|Zondag.
Wat doen de vrienden nadat ze taart hebben gegeten?|Ze luisteren naar muziek.|Ze gaan boodschappen doen.|Ze maken koffie.|Ze gaan naar huis.
Wat moet Julia volgens Emma zelf meenemen?|Iets om te drinken.|Iets om te eten.|Een cadeau.|Muziek.
Op welke dag kun je nu bij de huisarts terecht?|Dinsdag.|Maandag.|Woensdag.|Vrijdag.
Om welk tijdstip is de afspraak nu gepland?|Om elf uur.|Om tien uur.|Om twaalf uur.|Om negen uur.
Waar doet de vrouw na haar werk boodschappen?|In de supermarkt.|Op school.|In een restaurant.|Op haar werk.
Welke drie dingen wil de vrouw kopen?|Brood, melk en fruit.|Melk, kaas en brood.|Brood, vlees en rijst.|Fruit, kaas en water.
Afgelopen zaterdag heb ik mijn slaapkamer …|opgeruimd|opruimen|geruimd op|opruimde
Toen ik jong was, … ik regelmatig bij mijn opa en oma.|sliep|slaap|slapen|geslapen
Mijn zus staat in het weekend om negen uur …|op|aan|uit|af
Ik ga vandaag niet naar mijn werk, omdat …|ik ziek ben.|ik ben ziek.|ben ik ziek.|ziek ik ben.
De groene jas kost €100 en de blauwe €70. De groene jas is … dan de blauwe.|duurder|duur|duurst|de duurste
Ik loop naar de bakker om brood …|te kopen.|kopen.|te gekocht.|gekocht.
Ik kan dinsdag niet komen. Ik wil mijn afspraak naar donderdag …|verplaatsen|herhalen|meenemen|aanvragen
De trein heeft twintig minuten vertraging. Wat houdt dat in?|De trein is later dan gepland.|De trein is vroeger dan gepland.|De trein rijdt extra snel.|De trein is uitverkocht.
Deze broek past niet. Ik wil hem in de winkel … voor een grotere maat.|omruilen|aantrekken|meenemen|opzoeken
Lisa heeft op een vacature gereageerd. Morgen praat ze met de werkgever. Ze heeft een …|sollicitatiegesprek|vergadering|pauze|opleiding
Mijn buurvrouw is een week weg. Ik zorg … haar kat en planten.|voor|aan|over|naar
Ik zet elke maand geld opzij om een fiets te kopen. Ik ben aan het …|sparen|betalen|lenen|verdienen
Wat is de reden dat de dinsdagles vervalt?|De docent is ziek.|Er is geen lesboek.|Er zijn te weinig cursisten.|Het lokaal is bezet.
Wanneer moet je uiterlijk een e-mail sturen als je donderdag niet kunt komen?|Vóór woensdag.|Op donderdagavond.|Volgende week dinsdag.|Na de les van donderdag.
Hoe oud moet je minimaal zijn om op deze vacature te reageren?|18 jaar.|16 jaar.|20 jaar.|21 jaar.
Wat wil de lunchroom weten over je beschikbaarheid?|Op welke dagen je kunt werken.|Hoeveel uur je vroeger werkte.|Waarom je ontslag nam.|Welk salaris je wilt.
Wat verhindert de bezorging op vrijdag?|De vrouw moet werken.|De vrouw heeft vakantie.|De vrouw heeft een doktersafspraak.|De vrouw krijgt visite.
Op welk moment is de nieuwe bezorging gepland?|Maandagmiddag.|Maandagochtend.|Vrijdagochtend.|Vrijdagmiddag.
Wat is de oorzaak van het vervallen van de trein?|Een technisch probleem.|Een storm.|Een tekort aan reizigers.|Een gesloten station.
Op welk spoor moet je wachten op de volgende trein naar Utrecht?|Spoor 6.|Spoor 2.|Spoor 3.|Spoor 4.
De nieuwe sporthal … volgende maand geopend.|wordt|heeft|doet|gaat
De vrouw … tegenover mij woont, is verpleegkundige.|die|dat|wat|waar
Ik heb vier boeken gevonden. Ik heb … al twee gelezen.|er|het|ze|daar
Hoewel ik vandaag heel moe ben, …|ga ik naar mijn werk.|ik ga naar mijn werk.|ik naar mijn werk ga.|naar mijn werk ik ga.
Ik probeer iedere ochtend Nederlands …|te oefenen.|oefenen.|geoefend.|oefende.
Kun je mij vertellen …?|hoe laat de vergadering begint|hoe laat begint de vergadering|hoe laat de vergadering beginnen|hoe laat begint vergadering
Ik dacht dat het examen heel lastig zou zijn, maar het was makkelijker. Het examen is …|meegevallen|tegengevallen|uitgevallen|opgevallen
De gemeente wil inwoners stimuleren om vaker te fietsen. Wat betekent stimuleren?|Aanmoedigen.|Verbieden.|Beperken.|Controleren.
De werkgever hield bij het plannen rekening … mijn persoonlijke situatie.|met|aan|voor|over
Het restaurant sluit vroeger vanwege personeelstekort. Wat betekent personeelstekort?|Er zijn te weinig medewerkers.|Er zijn te veel medewerkers.|De medewerkers staken.|Er zijn weinig klanten.
Ik weet nog niet wat ik kies. Ik heb nog geen beslissing …|genomen|gemaakt|gedaan|gehouden
De huur is behoorlijk omhooggegaan. Wat betekent behoorlijk hier?|Aanzienlijk.|Nauwelijks.|Tijdelijk.|Een klein beetje.
Wat wil de gemeente vooral bereiken in het stadscentrum?|Minder auto's in het centrum.|Meer auto's in het centrum.|Meer winkels buiten het centrum.|Meer parkeerplaatsen.
Waarom denkt de gemeente dat het plan juist goed kan zijn voor winkels?|Een rustiger centrum kan meer bezoekers trekken.|Winkels mogen langer openblijven.|Parkeren wordt gratis.|Er komen minder concurrenten.
Waarom wilde Laura na verloop van tijd niet meer volledig thuiswerken?|Ze miste collega's en kon moeilijk stoppen met werken.|Ze kon zich thuis nooit concentreren.|Ze moest meer uren op kantoor werken.|Ze vond de files prettig.
Welke manier van werken past uiteindelijk het beste bij Laura?|Een combinatie van thuis en op kantoor werken.|Alle werkdagen thuiswerken.|Alle werkdagen op kantoor werken.|Helemaal stoppen met werken.
Met welk doel kocht Sophie aanvankelijk gebruikte kleding?|Om geld te besparen.|Om de nieuwste mode te volgen.|Om haar vrienden na te doen.|Om meer kleding te kopen.
Hoe gaat Sophie tegenwoordig om met haar aankopen?|Ze denkt beter na voordat ze iets koopt.|Ze koopt meer uit gewoonte.|Ze kijkt uitsluitend naar het merk.|Ze koopt alleen nieuwe kleding.
Welk voordeel ziet Eva in het overleg?|Ze weet beter wat haar collega's doen.|Ze krijgt extra vrije dagen.|Ze heeft minder taken.|Ze hoeft nooit meer alleen te werken.
Welke wijziging bespreken Mark en Eva?|Het overleg op een andere dag houden.|Het overleg helemaal afschaffen.|Het overleg alleen online houden.|De leidinggevende niet uitnodigen.
Als ik eerder van deze vacature had gehoord, …|zou ik zeker hebben gesolliciteerd.|zal ik zeker solliciteren.|heb ik zeker solliciteren.|had ik zeker solliciteren.
De nieuwe aanvragen moeten vóór maandag …|worden beoordeeld.|beoordelen.|worden beoordeelt.|zijn beoordelen.
De organisatie … ik regelmatig mee samenwerk, groeit snel.|waar|die|dat|wie
Hij zegt dat hij de documenten vorige week …|heeft kunnen versturen.|heeft kunnen verstuurt.|kunnen heeft verstuurd.|heeft gekund versturen.
Volgens de planning zou de directeur morgen een besluit bekendmaken. Wat drukt zou uit?|Een verwachting of aangekondigd plan.|Een vaststaande verplichting.|Een herhaalde gewoonte.|Een bewezen feit uit het verleden.
De kosten zijn veel hoger uitgevallen … we aanvankelijk hadden verwacht.|dan|als|zoals|doordat
De maatregelen hebben nauwelijks resultaat opgeleverd. Wat betekent nauwelijks?|Bijna geen.|Heel veel.|Alleen later.|Steeds meer.
De kritiek was terecht, al was de reactie vervelend. Wat betekent terecht?|Gerechtvaardigd.|Overdreven.|Onverwacht.|Onbeleefd.
Voor we beslissen, moeten we de voor- en nadelen goed …|afwegen|afleiden|afwijzen|afspreken
Het bedrijf stelt de lancering voorlopig uit. Wat betekent voorlopig?|Voor nu, zonder definitieve beslissing.|Onder alle omstandigheden.|Vóór de voorbereiding.|Zonder reden.
De gevolgen zijn groot. We moeten ons daarvan bewust …|zijn|houden|stellen|nemen
De werkgever kwam de afspraken niet na. Wat betekent afspraken nakomen?|Doen wat je hebt beloofd.|Een afspraak afzeggen.|Nieuwe regels bedenken.|Eerder vertrekken.
Wat is volgens de auteur de beste reactie op AI op school?|Leerlingen kritisch en verantwoord leren omgaan met AI.|Alle AI permanent verbieden.|Alle opdrachten door AI laten doen.|Schriftelijk onderwijs afschaffen.
Waarom vindt de auteur een volledig verbod op AI op lange termijn weinig effectief?|Leerlingen krijgen ook buiten school en in hun loopbaan met AI te maken.|AI is alleen op school beschikbaar.|Scholen mogen technologie niet beoordelen.|Leerlingen leren dan vanzelf alle informatie kritisch bekijken.
Wat staat in het artikel over duurzaam consumeren tegenover elkaar?|Wat consumenten duurzaam willen doen en wat ze werkelijk kopen.|Wat bedrijven verdienen en wat ze uitgeven.|Jongere en oudere consumenten.|Online en offline reclame.
Welke voorwaarde is volgens de laatste alinea belangrijk voor duurzaam gedrag?|Duurzame alternatieven moeten betaalbaar en praktisch zijn.|Iedereen moet dezelfde producten kiezen.|Bedrijven moeten alle goedkope producten schrappen.|Consumenten hebben alleen extra informatie nodig.
Waarvan hangt de invloed van sociale media volgens Marieke af?|Van hoe mensen sociale media gebruiken.|Alleen van de leeftijd van gebruikers.|Van het aantal sociale media dat bestaat.|Alleen van negatieve maatschappelijke gevolgen.
Wat is het uiteindelijke doel van Mariekes adviezen?|Mensen meer controle geven over hun eigen gebruik.|Mensen laten stoppen met alle technologie.|Mensen minder laten communiceren.|Mensen alleen nieuws laten lezen.
Wat kan een nadeel zijn van flexibel werken?|Werk en vrije tijd zijn soms moeilijk van elkaar te scheiden.|Werknemers kunnen nooit zelfstandig werken.|Organisaties kunnen geen personeel meer aannemen.|Werknemers krijgen automatisch minder loon.
Onder welke voorwaarde ziet de spreker voordelen van flexibel werken?|Als er duidelijke afspraken zijn.|Als iedereen altijd thuiswerkt.|Als er geen regels zijn.|Als alleen grote bedrijven het gebruiken.`,
`Mijn ouders … sinds kort in een klein huis.|wonen|woont|woon|gewoond
Morgen … ik met de bus naar school.|ga|gaan|gaat|ik ga
Anna heeft twee kleine kinderen. … kinderen spelen buiten.|Haar|Hun|Zijn|Ons
Ik wil … koffie bij het ontbijt, maar wel thee.|geen|niet|niemand|niets
Welke zin is juist?|Wij moeten dit weekend werken.|Wij moeten dit weekend werkt.|Wij dit weekend moeten werken.|Wij moeten werken dit weekend niet.
Er ligt een boek op de kast. … boek is van mijn zus.|Het|De|Een|Die
Ik ben ziek en wil een arts spreken. Ik maak een afspraak bij de …|huisarts|apotheek|kapper|opticien
Vanmiddag is de winkel gesloten. Wat betekent gesloten?|Je kunt er nu niet winkelen.|De winkel heeft veel bezoekers.|Alles is in de aanbieding.|De winkel gaat langer open.
Het waait hard en het is koud. Ik trek mijn dikke … aan.|jas|horloge|handdoek|bril
We hebben niets voor het avondeten. We moeten boodschappen …|doen|krijgen|maken|brengen
De bus rijdt om negen uur weg en is om 9.30 uur op het station. Hoelang zit je in de bus?|Een halfuur.|Een kwartier.|Drie kwartier.|Een uur.
Ik heb de vraag niet goed gehoord. Wilt u die …?|herhalen|ophalen|bestellen|betalen
Tot hoe laat is Supermarkt De Markt op zondag open?|Tot 17.00 uur.|Tot 12.00 uur.|Tot 18.00 uur.|Tot 20.00 uur.
Op welke dag is de winkel open van 09.00 tot 18.00 uur?|Zaterdag.|Zondag.|Maandag.|Vrijdag.
Welke activiteit staat bij Emma als eerste op het programma?|Samen taart eten.|Samen muziek luisteren.|Samen boodschappen doen.|Samen koken.
Wat hoeft Julia niet mee te nemen, omdat Emma dat zelf koopt?|Eten.|Drinken.|Een cadeau.|Muziek.
Wanneer is de afspraak verplaatst?|Naar dinsdag.|Naar donderdag.|Naar maandag.|Naar woensdag.
Hoe laat moet je voor de nieuwe afspraak komen?|Om 11.00 uur.|Om 09.00 uur.|Om 10.00 uur.|Om 12.00 uur.
Naar welke plek gaat de vrouw als ze klaar is met werken?|Naar de supermarkt.|Naar de tandarts.|Naar huis.|Naar het station.
Wat wil de vrouw onderweg kopen?|Melk, fruit en brood.|Kaas, fruit en brood.|Melk, rijst en vlees.|Brood, thee en koffie.
Ik heb vorige week mijn kamer …|opgeruimd|opruimen|opruimde|geruimd op
Als kind … ik vaak bij mijn oma thuis.|sliep|slaap|geslapen|slapen
Mijn zus staat op werkdagen altijd vroeg …|op|in|uit|af
Ik blijf thuis, want ik ben ziek. Welke bijzin heeft dezelfde betekenis?|omdat ik ziek ben|omdat ik ben ziek|omdat ben ik ziek|omdat ziek ik ben
De zwarte jas kost €90. De andere kost €60. De zwarte jas is … dan de andere.|duurder|duur|de duurste|duurst
Ik ga even naar de supermarkt om nog wat brood …|te kopen.|kopen.|gekocht.|te gekocht.
Ik wil niet op mijn huidige afspraakdag komen. Ik wil de afspraak …|verplaatsen|aanvragen|uitzoeken|herhalen
Op het bord staat dat de trein vertraging heeft. Wat weet je nu?|De trein komt later.|De trein komt eerder.|De trein is leeg.|De trein stopt nergens meer.
Ik heb een te kleine broek gekocht en wil een grotere. Ik wil de broek …|omruilen|aantrekken|uitzoeken|meenemen
Lisa wil bij een nieuw bedrijf werken. Ze heeft morgen een gesprek over de baan. Hoe heet dit?|Een sollicitatiegesprek.|Een werkvergadering.|Een koffiepauze.|Een opleiding.
Terwijl mijn buurvrouw weg is, zorg ik … haar huisdier.|voor|met|over|aan
Ik houd elke maand een deel van mijn loon over voor later. Dit noem je …|sparen|lenen|betalen|verdienen
Waarom staat er voor dinsdag een andere lesdag in de e-mail?|De docent kan wegens ziekte geen les geven.|De cursisten hebben vrij.|De school is verhuisd.|Er is een feest op school.
Wat moet een cursist voor de verplaatste les extra betalen?|Niets.|De helft van het lesgeld.|De volledige les opnieuw.|Een extra inschrijving.
Welke werktijden passen bij de vacature?|Drie dagen tussen maandag en vrijdag, overdag.|Alleen zaterdag en zondag.|Drie avonden in de week.|Alleen op zondagmiddag.
Welke contactgegevens moet je naast je naam in de e-mail vermelden?|Je telefoonnummer.|Je huisadres.|Je rekeningnummer.|Je geboortedatum.
Waarom moet de bezorgafspraak worden veranderd?|De vrouw is op vrijdag aan het werk.|De winkel is op vrijdag gesloten.|De vrouw gaat met vakantie.|De wasmachine is kapot.
Op welke dag en welk dagdeel wordt de wasmachine nu bezorgd?|Op maandag na de middag.|Op maandag in de ochtend.|Op vrijdag na de middag.|Op vrijdag in de ochtend.
Waarom is de oorspronkelijke trein niet beschikbaar?|Door een technische storing.|Door slecht weer.|Door werkzaamheden aan het station.|Door te weinig passagiers.
Waarvandaan vertrekt de eerstvolgende trein richting Utrecht?|Vanaf perron 6.|Vanaf perron 4.|Vanaf perron 3.|Vanaf perron 2.
De nieuwe school … volgend jaar geopend.|wordt|is geweest|heeft|doet
De vrouw … bij mij in de straat woont, werkt in een ziekenhuis.|die|wie|dat|wat
Ik heb vijf boeken geleend en … inmiddels al twee gelezen.|er|ze|het|daar
Hoewel ik na een lange dag moe ben, …|ga ik naar mijn werk.|ik ga naar mijn werk.|ik naar mijn werk ga.|naar mijn werk ik ga.
Ik probeer ook buiten de les Nederlands …|te oefenen.|oefen.|oefenen.|geoefend.
Weet je misschien …?|hoe laat de vergadering begint|hoe laat de vergadering beginnen|hoe laat begint de vergadering|hoe laat begint vergadering
Ik verwachtte weinig van mijn examen, maar het ging beter dan gedacht. Het is …|meegevallen|tegengevallen|opgevallen|uitgevallen
De school wil het lezen van boeken stimuleren. Wat betekent stimuleren?|Bevorderen.|Stopzetten.|Tegenhouden.|Verminderen.
Bij de nieuwe werkplanning hield de werkgever rekening … mijn persoonlijke situatie.|met|voor|over|aan
Door personeelstekort is het soms extra druk. Wat betekent dit woord?|Er zijn niet genoeg werknemers.|Er zijn te weinig bezoekers.|Er is te weinig werk.|Er zijn te veel werknemers.
Ik twijfel nog. Ik heb nog steeds geen definitieve beslissing …|genomen|gemaakt|gehouden|gedaan
De huur is het afgelopen jaar behoorlijk hoger geworden. Wat betekent behoorlijk?|In grote mate.|Bijna niet.|Binnenkort.|Langzaam.
Welke verandering wil de gemeente in de eerste plaats realiseren?|Het autoverkeer in het centrum beperken.|Het autoverkeer verplaatsen naar het centrum.|Het aantal winkels verkleinen.|Het busverkeer stoppen.
Waarom wil de gemeente minder auto's in het centrum?|Het is er druk en bewoners hebben last van lawaai en luchtvervuiling.|Er zijn te weinig winkels.|Winkeliers vragen om meer parkeerplaatsen.|Bewoners willen minder fietspaden.
Waarom was Laura aanvankelijk enthousiast over thuiswerken?|Ze kon zelf haar dag beter plannen.|Ze werkte minder dagen.|Ze kon eerder stoppen met werken.|Ze had geen contact met collega's nodig.
Waarom past de combinatie van thuiswerken en kantoorwerken goed bij Laura?|Thuis kan ze zich concentreren en op kantoor gemakkelijk overleggen.|Thuis hoeft ze niet te werken en op kantoor wel.|Op kantoor kan ze alleen werken en thuis overleggen.|Ze hoeft nooit meer met collega's te praten.
Wat was Sophies oorspronkelijke motivatie om tweedehands te kopen?|Minder geld aan kleding besteden.|Haar kledingkast vergroten.|De nieuwste trends volgen.|Haar vrienden overtuigen.
Welke verandering in Sophies gedrag komt naar voren?|Ze koopt bewuster en denkt langer na.|Ze koopt telkens sneller iets.|Ze kiest uitsluitend dure kleding.|Ze let niet meer op wat ze aanschaft.
Waarom vindt Eva het teamoverleg nuttig?|Het geeft haar meer inzicht in het werk van collega's.|Het verkort haar werkdag.|Het vervangt zelfstandig werken.|Het zorgt voor meer vakantietijd.
Wat willen de twee collega's voorstellen?|De dag van het overleg wijzigen.|Het overleg voortaan afzeggen.|Een nieuw team oprichten.|Het overleg zonder leidinggevende houden.
Als deze vacature eerder bij mij bekend was geweest, …|zou ik zeker hebben gesolliciteerd.|zou ik zeker solliciteert.|zal ik zeker hebben solliciteren.|had ik zeker solliciteren.
Alle dossiers moeten deze week …|worden beoordeeld.|worden beoordeelt.|beoordelen.|zijn beoordelen.
Het bedrijf … ik al lange tijd mee samenwerk, verhuist binnenkort.|waar|wie|die|dat
De medewerker verklaart dat hij de documenten op tijd …|heeft kunnen versturen.|heeft gekund versturen.|heeft kunnen verstuurt.|kunnen heeft verstuurd.
De directeur zou morgen de uitkomst van het overleg presenteren. Welke betekenis heeft zou hier?|Een verwachting of eerder afgesproken plan.|Een gewoonte uit zijn jeugd.|Een verplichting zonder uitzondering.|Een vaststaand feit.
De kosten zijn nog hoger uitgevallen … de organisatie aanvankelijk verwachtte.|dan|als|doordat|zoals
De nieuwe maatregelen hadden nauwelijks effect. Welk woord past bij die betekenis?|Bijna geen.|Enorm veel.|Uitsluitend kort.|Geleidelijk meer.
Ze vond de kritiek terecht. Welk woord heeft ongeveer dezelfde betekenis?|Gerechtvaardigd.|Onbeleefd.|Onverwacht.|Overdreven.
We moeten alle voor- en nadelen zorgvuldig … voordat we verdergaan.|afwegen|afspreken|afleiden|afwijzen
De organisatie wil het project voorlopig niet uitvoeren. Wat betekent voorlopig?|Voor de komende tijd, nog niet definitief.|In alle gevallen.|Meteen na de voorbereiding.|Zonder duidelijke reden.
We kennen de risico's en moeten ons daarvan bewust …|zijn|stellen|houden|nemen
Omdat de werkgever zijn afspraken niet nakwam, verloren werknemers vertrouwen. Wat betekent nakomen in deze context?|Uitvoeren wat is afgesproken.|Besluiten wijzigen zonder overleg.|Een afspraak beëindigen.|Een nieuwe afspraak plannen.
Welke oplossing sluit het beste aan bij de boodschap van de AI-tekst?|Leerlingen begeleiden bij zelfstandig en kritisch gebruik van AI.|Technologie uit het onderwijs verwijderen.|Leerlingen alle opdrachten laten uitbesteden.|Alleen het eindresultaat belangrijk maken.
Waarom wil de auteur het denkproces meenemen in de beoordeling?|Een goed eindresultaat alleen toont niet of de leerling zelfstandig heeft nagedacht.|Een leerling mag dan alle informatie overschrijven.|Docenten kunnen dan alle eindresultaten negeren.|Schriftelijke opdrachten zijn daardoor altijd overbodig.
Welk verschil analyseert de schrijver van de tekst over duurzaamheid?|Het verschil tussen milieubewuste intenties en het koopgedrag in de praktijk.|Het verschil tussen kleine en grote bedrijven.|Het verschil tussen oude en jonge consumenten.|Het verschil tussen fysieke en online winkels.
Waarom is alleen voorlichting volgens de tekst onvoldoende?|Meer kennis leidt niet automatisch tot ander gedrag.|Consumenten weten al precies welke producten duurzaam zijn.|Voorlichting maakt alle duurzame producten goedkoper.|Consumenten hebben geen interesse in duurzaamheid.
Welke visie heeft Marieke op de effecten van sociale media?|De effecten worden mede bepaald door het gebruiksgedrag.|De effecten zijn altijd schadelijk.|De effecten zijn uitsluitend gunstig.|Gebruikers kunnen geen enkele invloed uitoefenen.
Wat hoopt Marieke dat mensen met haar raad bereiken?|Meer grip op hun eigen gedrag op sociale media.|Helemaal geen digitale contacten meer.|Meer tijd op alle platforms doorbrengen.|Alleen zakelijke berichten bekijken.
Welke uitdaging van flexibel werken noemt de spreker?|Het bewaken van de grens tussen werk en privé.|Het volledig verdwijnen van banen.|Het onmogelijk maken van zelfstandig werken.|Het automatisch verhogen van lonen.
Welke boodschap geeft de spreker over flexibel werken mee?|Het kan goed werken als de afspraken helder zijn.|Het werkt altijd zonder duidelijke afspraken.|Het is alleen geschikt voor grote bedrijven.|Het vermindert altijd de werkdruk.`
];
// Explicit shared-form parser. Correct answer positions are mixed deterministically,
// preserving the original questions' stable IDs, topics, and answer explanations.
const VARIANT_BANKS = VARIANT_ROWS.map((block, v) => {
  const rows = block.trim().split('\n').map(s=>s.split('|'));
  if(rows.length!==80 || rows.some(r=>r.length!==5 || r.some(x=>!x.trim()) || new Set(r.slice(1)).size!==4)) throw Error('Invalid parallel form');
  return Array.from({length:4},(_,level)=>rows.slice(level*20,level*20+20).map(([q,correct,...wrong],j)=>{
    const original=Q[level][j];
    const k=(j*3+level+v+1)%4;
    const o=[...wrong];o.splice(k,0,correct);
    return {q,o,k,t:original.t};
  }));
});
const bank=(level,form=0)=>form===0?Q[level]:VARIANT_BANKS[form-1][level];

// Source-based questions that test a different detail have their own explanation.
const VARIANT_EXPLANATIONS = {
 "1:0:12":["Zaterdag is de winkel open van 09.00 tot 18.00 uur: hij sluit om zes uur 's avonds.","В субботу магазин открыт с 09:00 до 18:00, то есть закрывается в шесть вечера.","У суботу магазин відчинений з 09:00 до 18:00, тобто зачиняється о шостій вечора.","On Saturday the shop is open 09:00–18:00, so it closes at six in the evening."],
 "1:0:14":["Emma schrijft dat ze eerst taart eten en daarna naar muziek luisteren.","Эмма пишет, что после торта они будут слушать музыку.","Емма пише, що після торта вони слухатимуть музику.","Emma writes that they eat cake first and listen to music afterwards."],
 "1:1:13":["Cursisten moeten vóór woensdag een e-mail sturen als ze donderdag verhinderd zijn.","Если ученик не может прийти в четверг, письмо нужно отправить до среды.","Якщо учень не може прийти в четвер, лист потрібно надіслати до середи.","Students unable to attend on Thursday must send an email before Wednesday."],
 "1:1:14":["In de vacature staat dat je minimaal 18 jaar oud moet zijn.","В объявлении указан минимальный возраст — 18 лет.","В оголошенні вказано мінімальний вік — 18 років.","The vacancy states that applicants must be at least 18."],
 "1:2:13":["De gemeente verwacht dat een rustiger en aantrekkelijker centrum juist meer bezoekers trekt.","Муниципалитет ожидает, что более спокойный и привлекательный центр привлечёт больше посетителей.","Муніципалітет очікує, що спокійніший і привабливіший центр привабить більше відвідувачів.","The municipality expects a calmer, more attractive centre to bring in more visitors."],
 "1:2:14":["Laura miste haar collega's en kon na werktijd moeilijk stoppen.","Лауре не хватало общения с коллегами, и ей было трудно прекращать работу после окончания рабочего дня.","Лаурі бракувало спілкування з колегами, і їй було важко припиняти роботу після робочого дня.","Laura missed her colleagues and found it difficult to stop working after hours."],
 "1:3:13":["De auteur verwacht dat leerlingen ook buiten school en in hun loopbaan AI tegenkomen.","Автор отмечает, что учащиеся столкнутся с ИИ и за пределами школы, в том числе в будущей карьере.","Автор зазначає, що учні стикатимуться зі ШІ за межами школи, зокрема у майбутній кар'єрі.","The author expects students to encounter AI outside school and during their future careers."],
 "2:0:12":["Zondag is de winkel van 12.00 tot 17.00 uur open.","В воскресенье магазин открыт с 12:00 до 17:00.","У неділю магазин відчинений з 12:00 до 17:00.","On Sunday the shop is open from 12:00 to 17:00."],
 "2:0:13":["In de openingstijden staat zaterdag: 09.00–18.00.","В расписании на субботу указано 09:00–18:00.","У розкладі на суботу вказано 09:00–18:00.","The opening hours for Saturday are 09:00–18:00."],
 "2:0:15":["Emma zegt dat zij het eten koopt en vraagt Julia iets te drinken mee te nemen.","Эмма сама покупает еду, а Юлию просит принести напитки.","Емма сама купує їжу, а Юлію просить принести напої.","Emma says she will buy the food and asks Julia to bring drinks."],
 "2:1:13":["De e-mail zegt dat cursisten niet extra hoeven te betalen voor deze les.","В письме сказано, что за перенесённый урок не нужно доплачивать.","У листі сказано, що за перенесений урок не потрібно доплачувати.","The email says students do not have to pay extra for the rescheduled lesson."],
 "2:1:14":["De vacature vraagt drie werkdagen van maandag tot en met vrijdag tussen 09.00 en 16.00 uur.","Для вакансии требуется работать три дня с понедельника по пятницу в дневное время, с 09:00 до 16:00.","Для вакансії потрібно працювати три дні з понеділка по п'ятницю з 09:00 до 16:00.","The vacancy requires three weekdays between Monday and Friday, during 09:00–16:00."],
 "2:1:15":["De e-mail moet naam, telefoonnummer en beschikbare werkdagen bevatten.","В письме необходимо указать имя, номер телефона и доступные рабочие дни.","У листі потрібно вказати ім'я, номер телефону та доступні робочі дні.","The email must include a name, phone number and available workdays."],
 "2:2:13":["De gemeente noemt drukte, lawaai en luchtvervuiling als redenen.","Муниципалитет называет загруженность центра, шум и загрязнение воздуха.","Муніципалітет називає завантаженість центру, шум і забруднення повітря.","The municipality cites congestion, noise and air pollution."],
 "2:2:15":["Laura kan zich thuis beter concentreren en op kantoor gemakkelijker overleggen.","Лаура лучше концентрируется дома, а в офисе ей проще обсуждать вопросы с коллегами.","Лаура краще зосереджується вдома, а в офісі їй легше радитися з колегами.","Laura can concentrate better at home and consult colleagues more easily at the office."],
 "2:3:13":["Niet alleen het eindresultaat, maar ook wat de leerling zelf heeft begrepen en doordacht moet zichtbaar zijn.","Важно оценивать не только готовый результат, но и самостоятельное понимание и мышление ученика.","Важливо оцінювати не лише готовий результат, а й самостійне розуміння та мислення учня.","Assessment should reveal not just the final result but what the student understood and thought through independently."],
 "2:3:15":["De tekst zegt dat meer kennis niet automatisch leidt tot ander gedrag; alternatieven moeten haalbaar zijn.","В тексте поясняется, что знания сами по себе не меняют поведение: нужны доступные альтернативы.","У тексті пояснюється, що знання самі по собі не змінюють поведінку: потрібні доступні альтернативи.","The text explains that knowledge does not automatically change behaviour; alternatives must also be feasible."]
};
const explanationFor=(level,j,form)=>VARIANT_EXPLANATIONS[form+":"+level+":"+j]??EXPLANATIONS[level*20+j];
