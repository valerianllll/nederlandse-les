'use strict';
// Original learning cards keyed by level and item concept. All three parallel forms
// share the concept; cards teach it without copying a correct option from the test.
// Old report-card terms remain aliases only for duplicate detection; persisted personal cards are not overwritten.
const STUDY_CARD_TERM_ALIASES=Object.freeze({
 'morgen ga ik':'morgen ga ik naar mijn werk',
 'er twee':'ik heb er twee',
 'waarmee ik samenwerk':'de organisatie waarmee ik samenwerk',
 'volgens de planning zou':'volgens de planning zou de trein vertrekken'
});
// Fields: Dutch expression | Dutch explanation | Russian | Ukrainian | English | Dutch example
const STUDY_CARD_ROWS=[
`wonen in|ergens je huis hebben|жить в|жити в|to live in|Mijn ouders wonen in een dorp.
morgen ga ik naar mijn werk|ik ga de volgende dag naar mijn werk|завтра я пойду / поеду на работу|завтра я піду / поїду на роботу|tomorrow I will go to work|Morgen ga ik naar de dokter.
haar kinderen|de kinderen die zij heeft|её дети|її діти|her children|Zij brengt haar kinderen naar school.
geen koffie|zonder koffie|никакого кофе / без кофе|жодної кави / без кави|no coffee|Ik drink geen koffie, maar wel thee.
moeten werken|verplicht zijn om te werken|должен работать|мусити працювати|to have to work|Wij moeten morgen werken.
het boek|een boek met het bepaalde lidwoord het|книга (артикль het)|книжка (артикль het)|the book (het-word)|Het boek ligt op tafel.
de huisarts|de arts voor algemene gezondheidsklachten|семейный врач|сімейний лікар|the GP / family doctor|Ik maak een afspraak bij de huisarts.
gesloten|niet open|закрытый / закрыто|зачинений / зачинено|closed|De apotheek is op zondag gesloten.
de jas aantrekken|je jas aandoen|надевать куртку / пальто|одягати куртку / пальто|to put on a coat|Ik trek mijn jas aan.
boodschappen doen|dagelijkse inkopen doen|делать покупки (продуктов)|купувати продукти|to do the grocery shopping|Ik doe na mijn werk boodschappen.
een halfuur|dertig minuten|полчаса|пів години|half an hour|De wandeling duurt een halfuur.
herhalen|nog een keer zeggen of doen|повторять|повторювати|to repeat|Kunt u dat herhalen?
open zijn tot|tot een bepaald tijdstip toegankelijk zijn|быть открытым до|бути відчиненим до|to be open until|De winkel is open tot zes uur.
gratis|zonder te betalen|бесплатно|безкоштовно|free of charge|Je mag hier gratis koffie drinken.
eerst … daarna|als eerste … vervolgens|сначала … потом|спочатку … потім|first … then|Eerst koken we, daarna eten we.
iets meenemen|iets bij je hebben als je ergens naartoe gaat|взять что-то с собой|взяти щось із собою|to bring or take something along|Neem je iets te drinken mee?
de afspraak|een afgesproken ontmoeting of bezoek|запись / назначенная встреча|запис / призначена зустріч|the appointment|Ik heb dinsdag een afspraak.
om elf uur|op het tijdstip 11.00 uur|в одиннадцать часов|об одинадцятій годині|at eleven o’clock|De les begint om elf uur.
na het werk|wanneer je klaar bent met werken|после работы|після роботи|after work|Na het werk ga ik naar huis.
het fruit|vruchten die je kunt eten|фрукты|фрукти|fruit|Ik koop fruit op de markt.`,
`de kamer opruimen|spullen in de kamer netjes op hun plaats leggen|убирать комнату|прибирати кімнату|to tidy the room|Ik heb mijn kamer opgeruimd.
slapen – sliep – geslapen|in bed rusten (onregelmatig werkwoord)|спать — спал — спал (перфект)|спати — спав — спав (перфект)|to sleep – slept – slept|Vroeger sliep ik bij mijn oma.
opstaan|uit bed komen|вставать (с кровати)|вставати (з ліжка)|to get up|Ik sta elke ochtend vroeg op.
omdat ik ziek ben|met als reden dat ik ziek ben|потому что я болею|тому що я хворію|because I am ill|Ik blijf thuis omdat ik ziek ben.
duurder dan|met een hogere prijs dan|дороже, чем|дорожче, ніж|more expensive than|Deze fiets is duurder dan die fiets.
om brood te kopen|met het doel brood te kopen|чтобы купить хлеб|щоб купити хліб|in order to buy bread|Ik ga naar de bakker om brood te kopen.
een afspraak verplaatsen|een afspraak naar een ander moment zetten|перенести запись / встречу|перенести запис / зустріч|to reschedule an appointment|Kan ik mijn afspraak naar vrijdag verplaatsen?
vertraging hebben|later zijn dan gepland|задерживаться / опаздывать|затримуватися / запізнюватися|to be delayed|De trein heeft tien minuten vertraging.
iets omruilen|iets terugbrengen en iets anders ervoor krijgen|обменять товар|обміняти товар|to exchange something|Ik wil deze schoenen omruilen voor maat 39.
het sollicitatiegesprek|een gesprek met een werkgever over een baan|собеседование при приёме на работу|співбесіда під час прийняття на роботу|the job interview|Morgen heeft ze een sollicitatiegesprek.
zorgen voor|iemand of iets verzorgen|заботиться о|піклуватися про|to take care of|Ik zorg voor de hond van mijn buurvrouw.
geld opzijzetten|geld bewaren voor later|откладывать деньги|відкладати гроші|to put money aside|Elke maand zet ik wat geld opzij.
niet doorgaan|niet plaatsvinden zoals gepland|не состояться|не відбутися|to be cancelled / not take place|De les gaat vandaag niet door.
uiterlijk|niet later dan|не позднее|не пізніше|no later than|Stuur je antwoord uiterlijk woensdag.
de werkervaring|ervaring die je tijdens werk hebt opgedaan|опыт работы|досвід роботи|work experience|Voor deze baan is werkervaring niet nodig.
vermelden|informatie noemen of opschrijven|указывать / упоминать|зазначати / згадувати|to state / mention|Vermeld je naam in de e-mail.
de bezorging|het afleveren van iets|доставка|доставка|the delivery|De bezorging is op maandag gepland.
maandagmiddag|op maandag na twaalf uur, in de middag|в понедельник после полудня|у понеділок після полудня|Monday afternoon|De monteur komt maandagmiddag.
de technische storing|een probleem waardoor iets technisch niet werkt|техническая неисправность|технічна несправність|the technical fault|Door een technische storing rijdt de trein niet.
vanaf spoor vijf|van het vijfde spoor|с пятого пути (на станции)|з п’ятої колії (на станції)|from platform five|De trein vertrekt vanaf spoor vijf.`,
`worden geopend|open gemaakt worden|быть открытым (в пассиве: открывается)|бути відкритим (пасив: відкривається)|to be opened|De bibliotheek wordt volgend jaar geopend.
de vrouw die hier woont|de vrouw die op deze plek woont|женщина, которая здесь живёт|жінка, яка тут живе|the woman who lives here|De vrouw die hier woont werkt in een ziekenhuis.
ik heb er twee|ik heb twee van de eerder genoemde dingen|у меня их два / две|у мене їх два / дві|I have two of them|Heb je pennen nodig? Ik heb er twee.
hoewel ik moe ben|ook al ben ik moe|хотя я устал(а)|хоча я втомився / втомилася|although I am tired|Hoewel ik moe ben, ga ik wandelen.
proberen te oefenen|je best doen om te oefenen|пытаться практиковаться|намагатися практикуватися|to try to practise|Ik probeer elke dag Nederlands te oefenen.
hoe laat de vergadering begint|op welk tijdstip de vergadering start|во сколько начинается собрание|о котрій годині починається нарада|what time the meeting starts|Weet je hoe laat de vergadering begint?
meevallen|beter zijn dan verwacht|оказаться лучше, чем ожидалось|виявитися кращим, ніж очікувалося|to turn out better than expected|Het examen viel mee.
stimuleren|aanmoedigen of bevorderen|стимулировать / поощрять|стимулювати / заохочувати|to encourage / promote|De docent stimuleert ons om Nederlands te spreken.
rekening houden met|iets meewegen bij een beslissing|учитывать / принимать во внимание|враховувати / брати до уваги|to take into account|We houden rekening met je wensen.
het personeelstekort|een gebrek aan medewerkers|нехватка персонала|нестача персоналу|the staff shortage|Door personeelstekort sluit de winkel eerder.
een beslissing nemen|een keuze maken en vastleggen|принять решение|ухвалити рішення|to make a decision|We hebben een beslissing genomen.
behoorlijk|in aanzienlijke mate|довольно сильно / значительно|доволі сильно / значно|considerably / quite a lot|De prijzen zijn behoorlijk gestegen.
verminderen|minder maken of minder worden|сокращать / уменьшать|скорочувати / зменшувати|to reduce / decrease|De gemeente wil de verkeersdrukte verminderen.
zich zorgen maken over|ongerust zijn over iets|беспокоиться о|хвилюватися через / про|to be worried about|Winkeliers maken zich zorgen over het plan.
je tijd indelen|bepalen hoe je je tijd gebruikt|распределять своё время|розподіляти свій час|to organise your time|Thuis kan ik mijn tijd zelf indelen.
overleggen met|samen bespreken wat je gaat doen|советоваться с / обсуждать с|радитися з / обговорювати з|to consult with|Ik overleg graag met mijn collega’s.
geld besparen|minder geld uitgeven|экономить деньги|заощаджувати гроші|to save money by spending less|Met tweedehands kleding bespaar ik geld.
nadenken over|iets rustig overwegen|обдумывать / размышлять о|обмірковувати / розмірковувати про|to think about / consider|Ik denk langer na over mijn aankopen.
bezig zijn met|met iets aan het werk zijn|заниматься чем-либо|займатися чимось|to be occupied with|Ik weet waar mijn collega’s mee bezig zijn.
het voorstel|een idee dat je aan anderen voorlegt|предложение|пропозиція|the proposal|Eva heeft een voorstel voor het teamoverleg.`,
`als ik het had geweten|in de denkbeeldige situatie dat ik het wist (verleden)|если бы я это знал(а)|якби я це знав / знала|if I had known|Als ik het had geweten, was ik eerder gekomen.
worden beoordeeld|een beoordeling krijgen|быть оценённым / рассмотренным|бути оціненим / розглянутим|to be assessed / evaluated|De aanvragen moeten worden beoordeeld.
de organisatie waarmee ik samenwerk|de organisatie die samen met mij werkt|организация, с которой я сотрудничаю|організація, з якою я співпрацюю|the organisation I work with|De organisatie waarmee ik samenwerk groeit snel.
hebben kunnen versturen|in staat zijn geweest iets te versturen|смочь отправить (в прошедшем)|змогти надіслати (у минулому)|to have been able to send|Ik heb de documenten op tijd kunnen versturen.
volgens de planning zou de trein vertrekken|het was de bedoeling dat de trein zou vertrekken|по плану поезд должен был отправиться|за планом потяг мав вирушити|the train was scheduled to leave|Volgens de planning zou de trein om tien uur vertrekken.
hoger uitvallen dan verwacht|uiteindelijk hoger zijn dan men dacht|оказаться выше, чем ожидалось|виявитися вищим, ніж очікувалося|to turn out higher than expected|De kosten vielen hoger uit dan verwacht.
nauwelijks|bijna niet of bijna geen|едва / почти не|ледь / майже не|hardly / scarcely|Ik had nauwelijks tijd om te eten.
terecht|met een goede reden, gerechtvaardigd|справедливо / обоснованно|справедливо / обґрунтовано|rightly / justifiably|De klant klaagde terecht over de fout.
de voor- en nadelen afwegen|de voordelen en nadelen zorgvuldig vergelijken|взвешивать плюсы и минусы|зважувати переваги й недоліки|to weigh up the pros and cons|We moeten de voor- en nadelen afwegen.
voorlopig|voor de komende tijd, nog niet definitief|пока / на данный момент|поки що / наразі|for the time being / provisionally|De winkel blijft voorlopig gesloten.
zich bewust zijn van|beseffen dat iets bestaat of gebeurt|осознавать|усвідомлювати|to be aware of|Ik ben me bewust van het risico.
afspraken nakomen|doen wat je hebt afgesproken|соблюдать договорённости|дотримуватися домовленостей|to honour commitments|Zij komt haar afspraken altijd na.
kritisch omgaan met|iets niet zomaar aannemen en bewust gebruiken|критически подходить к / осознанно обращаться с|критично ставитися до / свідомо користуватися|to engage with something critically|Leerlingen leren kritisch om te gaan met AI.
mondeling toelichten|met gesproken woorden uitleggen|пояснять устно|пояснювати усно|to explain orally|Je moet je antwoord mondeling toelichten.
daadwerkelijk|in werkelijkheid, echt|действительно / на деле|справді / насправді|actually / in reality|Het plan moet daadwerkelijk worden uitgevoerd.
haalbaar|mogelijk om te realiseren|осуществимый / выполнимый|здійсненний / посильний|feasible / achievable|De oplossing moet financieel haalbaar zijn.
afhangen van|bepaald worden door|зависеть от|залежати від|to depend on|Het resultaat hangt af van je inzet.
grip krijgen op|meer controle of inzicht krijgen in iets|получить контроль над|здобути контроль над|to gain more control over|Ik wil meer grip krijgen op mijn gewoonten.
werk en privé scheiden|werk en het persoonlijke leven gescheiden houden|разделять работу и личную жизнь|розділяти роботу й особисте життя|to keep work and private life separate|Thuiswerken maakt het lastig om werk en privé te scheiden.
mits|op voorwaarde dat|при условии, что|за умови, що|provided that|Je kunt thuiswerken, mits je duidelijke afspraken maakt.`
];
const STUDY_CARDS=STUDY_CARD_ROWS.map(level=>level.split('\n').map(line=>{
 const [term,nl,ru,uk,en,example]=line.split('|');
 return {term,meanings:{nl,ru,uk,en},example};
}));

