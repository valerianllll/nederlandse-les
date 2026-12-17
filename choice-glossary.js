'use strict';
// Reviewed contextual meanings for every A1–B2 lexical answer option (NL, RU, UK, EN).
const CHOICE_GLOSSARY=Object.freeze({
  "tandarts": [
    "de arts die je gebit behandelt",
    "стоматолог — лечит зубы",
    "стоматолог — лікує зуби",
    "dentist — treats your teeth"
  ],
  "huisarts": [
    "de arts bij wie je bij algemene ziekte meestal eerst komt",
    "врач общей практики, семейный врач — к нему обычно обращаются при болезни",
    "сімейний лікар — до нього зазвичай звертаються при хворобі",
    "GP, family doctor — usually your first contact when ill"
  ],
  "apotheek": [
    "de plek waar je geneesmiddelen haalt",
    "аптека — место, где получают лекарства",
    "аптека — місце, де отримують ліки",
    "pharmacy — a place to get medicines"
  ],
  "kapper": [
    "iemand die haar knipt",
    "парикмахер — стрижёт волосы",
    "перукар — стриже волосся",
    "hairdresser — cuts hair"
  ],
  "bakker": [
    "iemand die brood bakt of verkoopt",
    "пекарь — печёт или продаёт хлеб",
    "пекар — пече або продає хліб",
    "baker — makes or sells bread"
  ],
  "opticien": [
    "iemand die brillen aanmeet en verkoopt",
    "оптик — подбирает и продаёт очки",
    "оптик — підбирає й продає окуляри",
    "optician — fits and sells glasses"
  ],
  "Je kunt er niets kopen.": [
    "Er is geen mogelijkheid om daar iets te kopen.",
    "Там нельзя ничего купить.",
    "Там не можна нічого купити.",
    "You cannot buy anything there."
  ],
  "Alles is goedkoper.": [
    "Alle producten kosten minder.",
    "Всё дешевле.",
    "Усе дешевше.",
    "Everything is cheaper."
  ],
  "Er zijn veel klanten.": [
    "Veel mensen doen daar aankopen.",
    "Там много покупателей.",
    "Там багато покупців.",
    "There are many customers."
  ],
  "De winkel gaat vroeger open.": [
    "De winkel opent eerder op de dag.",
    "Магазин открывается раньше.",
    "Магазин відкривається раніше.",
    "The shop opens earlier."
  ],
  "De winkel heeft korting.": [
    "Producten zijn met korting te koop.",
    "В магазине скидка.",
    "У магазині знижка.",
    "The shop has a discount."
  ],
  "De winkel is druk.": [
    "Er zijn veel mensen in de winkel.",
    "В магазине многолюдно.",
    "У магазині людно.",
    "The shop is busy."
  ],
  "Je kunt niet in de winkel kopen.": [
    "Je kunt daar niets kopen.",
    "Там нельзя совершать покупки.",
    "Там не можна робити покупки.",
    "You cannot shop there."
  ],
  "De winkel blijft langer open.": [
    "Je kunt er tot een later tijdstip winkelen.",
    "Магазин остаётся открытым дольше.",
    "Магазин залишається відкритим довше.",
    "The shop stays open longer."
  ],
  "De winkel heeft veel bezoekers.": [
    "Veel mensen komen naar de winkel.",
    "У магазина много посетителей.",
    "У магазину багато відвідувачів.",
    "The shop has many visitors."
  ],
  "Alles is in de aanbieding.": [
    "Alles is tijdelijk goedkoper te koop.",
    "Всё продаётся по акции.",
    "Усе продається за акцією.",
    "Everything is on special offer."
  ],
  "De winkel gaat langer open.": [
    "De winkel is gedurende meer tijd open.",
    "Магазин будет открыт дольше.",
    "Магазин буде відкритим довше.",
    "The shop will be open longer."
  ],
  "Je kunt er nu niet winkelen.": [
    "Op dit moment is winkelen daar niet mogelijk.",
    "Сейчас там нельзя делать покупки.",
    "Зараз там не можна робити покупки.",
    "You cannot shop there now."
  ],
  "handdoek": [
    "de doek waarmee je jezelf afdroogt",
    "полотенце — им вытираются",
    "рушник — ним витираються",
    "towel — used to dry yourself"
  ],
  "bril": [
    "de bril om beter te zien of je ogen te beschermen",
    "очки — для зрения или защиты глаз",
    "окуляри — для зору або захисту очей",
    "glasses — for vision or eye protection"
  ],
  "jas": [
    "de bovenkleding die je buiten draagt",
    "куртка, пальто — верхняя одежда",
    "куртка, пальто — верхній одяг",
    "coat, jacket — outerwear"
  ],
  "horloge": [
    "het horloge om de tijd af te lezen, vaak om je pols",
    "наручные часы — показывают время",
    "наручний годинник — показує час",
    "watch — tells the time"
  ],
  "nemen": [
    "iets pakken of kiezen, bijvoorbeeld de bus nemen",
    "брать, выбирать (de bus nemen — ехать на автобусе)",
    "брати, обирати (de bus nemen — їхати автобусом)",
    "take, choose (de bus nemen — take the bus)"
  ],
  "krijgen": [
    "iets ontvangen, bijvoorbeeld een cadeau krijgen",
    "получать (een cadeau krijgen — получить подарок)",
    "отримувати (een cadeau krijgen — отримати подарунок)",
    "get, receive (een cadeau krijgen — receive a gift)"
  ],
  "brengen": [
    "iets of iemand naar een plaats vervoeren",
    "приносить, отвозить (een pakket brengen — принести посылку)",
    "приносити, відвозити (een pakket brengen — принести посилку)",
    "bring, take to a place (een pakket brengen — deliver a parcel)"
  ],
  "doen": [
    "een activiteit uitvoeren; boodschappen doen is winkelen voor dagelijkse benodigdheden",
    "делать; boodschappen doen — ходить за покупками",
    "робити; boodschappen doen — ходити за покупками",
    "do; boodschappen doen — do the grocery shopping"
  ],
  "geven": [
    "iets aan iemand overhandigen",
    "давать (een cadeau geven — дарить подарок)",
    "давати (een cadeau geven — дарувати подарунок)",
    "give (een cadeau geven — give a gift)"
  ],
  "maken": [
    "iets produceren of bereiden, bijvoorbeeld eten maken",
    "делать, создавать, готовить (eten maken — готовить еду)",
    "робити, створювати, готувати (eten maken — готувати їжу)",
    "make, prepare (eten maken — prepare food)"
  ],
  "Een kwartier.": [
    "Vijftien minuten.",
    "Четверть часа — 15 минут.",
    "Чверть години — 15 хвилин.",
    "A quarter of an hour — 15 minutes."
  ],
  "Een halfuur.": [
    "Dertig minuten.",
    "Полчаса — 30 минут.",
    "Пів години — 30 хвилин.",
    "Half an hour — 30 minutes."
  ],
  "Een uur.": [
    "Zestig minuten.",
    "Один час — 60 минут.",
    "Одна година — 60 хвилин.",
    "One hour — 60 minutes."
  ],
  "Anderhalf uur.": [
    "Negentig minuten.",
    "Полтора часа — 90 минут.",
    "Півтори години — 90 хвилин.",
    "One and a half hours — 90 minutes."
  ],
  "Vijftien minuten.": [
    "Een kwartier.",
    "15 минут — четверть часа.",
    "15 хвилин — чверть години.",
    "15 minutes — a quarter of an hour."
  ],
  "Zestig minuten.": [
    "Een uur.",
    "60 минут — один час.",
    "60 хвилин — одна година.",
    "60 minutes — one hour."
  ],
  "Vijfenveertig minuten.": [
    "Drie kwartier.",
    "45 минут — три четверти часа.",
    "45 хвилин — три чверті години.",
    "45 minutes — three quarters of an hour."
  ],
  "Dertig minuten.": [
    "Een halfuur.",
    "30 минут — полчаса.",
    "30 хвилин — пів години.",
    "30 minutes — half an hour."
  ],
  "Drie kwartier.": [
    "Vijfenveertig minuten.",
    "Три четверти часа — 45 минут.",
    "Три чверті години — 45 хвилин.",
    "Three quarters of an hour — 45 minutes."
  ],
  "betalen": [
    "geld geven voor iets, bijvoorbeeld een rekening betalen",
    "платить (een rekening betalen — оплатить счёт)",
    "платити (een rekening betalen — оплатити рахунок)",
    "pay (een rekening betalen — pay a bill)"
  ],
  "bestellen": [
    "vragen om een product of gerecht",
    "заказывать (een pizza bestellen — заказать пиццу)",
    "замовляти (een pizza bestellen — замовити піцу)",
    "order (een pizza bestellen — order a pizza)"
  ],
  "herhalen": [
    "iets nog een keer zeggen of doen",
    "повторять — сказать или сделать ещё раз",
    "повторювати — сказати або зробити ще раз",
    "repeat — say or do something again"
  ],
  "ophalen": [
    "ergens heen gaan om iets of iemand mee te nemen",
    "забирать (een pakket ophalen — забрать посылку)",
    "забирати (een pakket ophalen — забрати посилку)",
    "pick up, collect (een pakket ophalen — collect a parcel)"
  ],
  "verplaatsen": [
    "iets naar een andere plek of een ander tijdstip zetten",
    "перемещать, переносить (een afspraak verplaatsen — перенести встречу или запись)",
    "переміщувати, переносити (een afspraak verplaatsen — перенести зустріч або запис)",
    "move, reschedule (een afspraak verplaatsen — reschedule an appointment)"
  ],
  "aanvragen": [
    "officieel om iets vragen",
    "запрашивать, подавать заявку (een vergunning aanvragen — подавать заявление на разрешение)",
    "запитувати, подавати заявку (een vergunning aanvragen — подати заяву на дозвіл)",
    "apply for, request (een vergunning aanvragen — apply for a permit)"
  ],
  "voorbereiden": [
    "iets van tevoren in orde maken",
    "подготавливать (een gesprek voorbereiden — подготовить разговор)",
    "готуватися або готувати щось (een gesprek voorbereiden — підготувати розмову)",
    "prepare (een gesprek voorbereiden — prepare for a conversation)"
  ],
  "De trein vertrekt eerder.": [
    "De trein gaat eerder weg.",
    "Поезд отправляется раньше.",
    "Потяг вирушає раніше.",
    "The train departs earlier."
  ],
  "De trein rijdt sneller.": [
    "De trein heeft een hogere snelheid.",
    "Поезд едет быстрее.",
    "Потяг їде швидше.",
    "The train travels faster."
  ],
  "De trein is te laat.": [
    "De trein komt of vertrekt later dan gepland.",
    "Поезд опаздывает.",
    "Потяг запізнюється.",
    "The train is late."
  ],
  "De trein is helemaal vol.": [
    "Er is geen vrije ruimte meer.",
    "Поезд полностью заполнен.",
    "Потяг повністю заповнений.",
    "The train is completely full."
  ],
  "De trein is vroeger dan gepland.": [
    "De trein is eerder dan op het rooster staat.",
    "Поезд прибывает или отправляется раньше запланированного времени.",
    "Потяг прибуває або вирушає раніше запланованого часу.",
    "The train is earlier than scheduled."
  ],
  "De trein rijdt extra snel.": [
    "De trein rijdt met een bijzonder hoge snelheid.",
    "Поезд едет особенно быстро.",
    "Потяг їде особливо швидко.",
    "The train travels especially fast."
  ],
  "De trein is uitverkocht.": [
    "Voor de trein zijn geen kaartjes meer te koop.",
    "Все билеты на поезд проданы.",
    "Усі квитки на потяг продано.",
    "The train is sold out."
  ],
  "De trein is later dan gepland.": [
    "De trein wijkt af van het rooster en is te laat.",
    "Поезд позже запланированного времени.",
    "Потяг пізніше запланованого часу.",
    "The train is later than scheduled."
  ],
  "De trein komt later.": [
    "De trein arriveert op een later tijdstip.",
    "Поезд прибудет позже.",
    "Потяг прибуде пізніше.",
    "The train arrives later."
  ],
  "De trein komt eerder.": [
    "De trein arriveert op een vroeger tijdstip.",
    "Поезд прибудет раньше.",
    "Потяг прибуде раніше.",
    "The train arrives earlier."
  ],
  "De trein is leeg.": [
    "Er zitten geen reizigers in de trein.",
    "Поезд пустой.",
    "Потяг порожній.",
    "The train is empty."
  ],
  "De trein stopt nergens meer.": [
    "De trein maakt geen tussenstops meer.",
    "Поезд больше нигде не останавливается.",
    "Потяг більше ніде не зупиняється.",
    "The train no longer stops anywhere."
  ],
  "omruilen": [
    "een gekocht artikel terugbrengen en een ander artikel krijgen",
    "обменивать купленный товар (например, на другой размер)",
    "обмінювати придбаний товар (наприклад, на інший розмір)",
    "exchange an item (for example, for another size)"
  ],
  "uitzoeken": [
    "een keuze maken uit mogelijkheden of iets onderzoeken",
    "выбирать, подбирать; выяснять (een broek uitzoeken — выбрать брюки)",
    "обирати, підбирати; з'ясовувати (een broek uitzoeken — обрати штани)",
    "select, figure out (een broek uitzoeken — pick out trousers)"
  ],
  "aantrekken": [
    "een kledingstuk aandoen; ook iemand of iets lokken",
    "надевать одежду; также привлекать (een jas aantrekken — надеть куртку)",
    "одягати; також приваблювати (een jas aantrekken — одягнути куртку)",
    "put on clothing; also attract (een jas aantrekken — put on a coat)"
  ],
  "meenemen": [
    "iets of iemand met je mee laten gaan",
    "брать с собой (een tas meenemen — взять с собой сумку)",
    "брати із собою (een tas meenemen — взяти із собою сумку)",
    "take along (een tas meenemen — take a bag along)"
  ],
  "opzoeken": [
    "iets terugvinden in een bron of iemand bezoeken",
    "искать информацию; навещать (een woord opzoeken — найти слово в словаре)",
    "шукати інформацію; відвідувати (een woord opzoeken — знайти слово в словнику)",
    "look up information; visit (een woord opzoeken — look up a word)"
  ],
  "vergadering": [
    "de bijeenkomst waarin mensen zaken bespreken",
    "совещание, собрание",
    "нарада, збори",
    "meeting for discussion"
  ],
  "opleiding": [
    "het traject waarin je kennis of een beroep leert",
    "обучение, образовательная программа",
    "навчання, освітня програма",
    "education, training programme"
  ],
  "pauze": [
    "de korte onderbreking van een activiteit",
    "перерыв",
    "перерва",
    "break, pause"
  ],
  "sollicitatiegesprek": [
    "het gesprek met een werkgever over een baan waarvoor je solliciteert",
    "собеседование при устройстве на работу",
    "співбесіда під час працевлаштування",
    "job interview"
  ],
  "Een werkvergadering.": [
    "Een bijeenkomst waarin collega's werkzaken bespreken.",
    "Рабочее совещание.",
    "Робоча нарада.",
    "A work meeting."
  ],
  "Een koffiepauze.": [
    "Een korte onderbreking om koffie te drinken of te rusten.",
    "Перерыв на кофе.",
    "Перерва на каву.",
    "A coffee break."
  ],
  "Een sollicitatiegesprek.": [
    "Een gesprek met een mogelijke werkgever over een vacature.",
    "Собеседование по поводу вакансии.",
    "Співбесіда щодо вакансії.",
    "A job interview."
  ],
  "Een opleiding.": [
    "Een leertraject om kennis en vaardigheden op te doen.",
    "Обучение, учебная программа.",
    "Навчання, навчальна програма.",
    "A course of study or training programme."
  ],
  "over": [
    "bijvoorbeeld praten over een onderwerp; zich zorgen maken over iets",
    "о, об; praten over — говорить о чём-то, zich zorgen maken over — беспокоиться о чём-то",
    "про; praten over — говорити про щось, zich zorgen maken over — хвилюватися через щось",
    "about; praten over — talk about, zich zorgen maken over — worry about"
  ],
  "voor": [
    "voor iemand zorgen, iets voor iemand doen",
    "для, за; zorgen voor — заботиться о ком-то, iets voor iemand doen — делать что-то для кого-то",
    "для, за; zorgen voor — піклуватися про когось, iets voor iemand doen — робити щось для когось",
    "for; zorgen voor — take care of, iets voor iemand doen — do something for someone"
  ],
  "naar": [
    "bijvoorbeeld naar huis gaan of naar muziek luisteren",
    "в, к, по направлению; naar huis gaan — идти домой, naar muziek luisteren — слушать музыку",
    "до, у, в напрямку; naar huis gaan — іти додому, naar muziek luisteren — слухати музику",
    "to, towards; naar huis gaan — go home, naar muziek luisteren — listen to music"
  ],
  "aan": [
    "bijvoorbeeld denken aan iemand of iets aan iemand geven",
    "к, о; denken aan — думать о ком-то, iets aan iemand geven — дать кому-то что-то",
    "до, про; denken aan — думати про когось, iets aan iemand geven — дати комусь щось",
    "to, at; denken aan — think about, iets aan iemand geven — give something to someone"
  ],
  "met": [
    "samen met iemand; rekening houden met iets",
    "с, вместе с; rekening houden met — учитывать что-то",
    "з, разом із; rekening houden met — враховувати щось",
    "with; rekening houden met — take into account"
  ],
  "op": [
    "bijvoorbeeld op de tafel; wachten op iemand of iets",
    "на; wachten op — ждать кого-то или чего-то",
    "на; wachten op — чекати когось або чогось",
    "on; wachten op — wait for someone or something"
  ],
  "lenen": [
    "iets tijdelijk van iemand krijgen of aan iemand geven",
    "брать или давать взаймы (geld lenen — занимать деньги или одалживать)",
    "позичати (geld lenen — позичати гроші)",
    "borrow or lend (geld lenen — borrow or lend money)"
  ],
  "verdienen": [
    "geld ontvangen voor werk; ook iets waard zijn",
    "зарабатывать; заслуживать (geld verdienen — зарабатывать деньги)",
    "заробляти; заслуговувати (geld verdienen — заробляти гроші)",
    "earn; deserve (geld verdienen — earn money)"
  ],
  "sparen": [
    "geld opzijzetten voor later",
    "копить, откладывать деньги на будущее",
    "заощаджувати, відкладати гроші на майбутнє",
    "save up — put money aside for later"
  ],
  "uitgevallen": [
    "voltooid deelwoord van uitvallen: niet doorgaan, stoppen met werken; met een bepaling ook een resultaat hebben (goed uitgevallen)",
    "отменённый, вышедший из строя (uitvallen); с уточнением — получиться каким-то (goed uitgevallen — получилось хорошо)",
    "скасований, такий, що перестав працювати (uitvallen); з уточненням — вийти певним чином (goed uitgevallen — вийшло добре)",
    "past participle of uitvallen: be cancelled, fail; with a modifier, turn out a certain way (goed uitgevallen — turned out well)"
  ],
  "meegevallen": [
    "voltooid deelwoord van meevallen: beter of gemakkelijker zijn dan verwacht",
    "оказался лучше или легче, чем ожидалось (meevallen)",
    "виявився кращим або легшим, ніж очікувалося (meevallen)",
    "turned out better or easier than expected (meevallen)"
  ],
  "tegengevallen": [
    "voltooid deelwoord van tegenvallen: slechter zijn dan verwacht",
    "оказался хуже, чем ожидалось, разочаровал (tegenvallen)",
    "виявився гіршим, ніж очікувалося, розчарував (tegenvallen)",
    "turned out worse than expected (tegenvallen)"
  ],
  "opgevallen": [
    "voltooid deelwoord van opvallen: aandacht trekken, merkbaar zijn",
    "бросился в глаза, привлёк внимание (opvallen)",
    "впав в око, привернув увагу (opvallen)",
    "stood out, attracted attention (opvallen)"
  ],
  "Verbieden.": [
    "Iets niet toestaan.",
    "Запрещать — не разрешать что-либо.",
    "Забороняти — не дозволяти щось.",
    "Forbid — not allow something."
  ],
  "Controleren.": [
    "Nagaan of iets klopt of goed gaat.",
    "Проверять, контролировать.",
    "Перевіряти, контролювати.",
    "Check, monitor."
  ],
  "Verminderen.": [
    "Minder maken of worden.",
    "Уменьшать(ся), сокращать(ся).",
    "Зменшувати(ся), скорочувати(ся).",
    "Reduce, decrease."
  ],
  "Aanmoedigen.": [
    "Iemand aansporen om iets te doen.",
    "Поощрять, побуждать к действию.",
    "Заохочувати, спонукати до дії.",
    "Encourage, urge someone to do something."
  ],
  "Beperken.": [
    "Grenzen stellen aan iets.",
    "Ограничивать.",
    "Обмежувати.",
    "Limit, restrict."
  ],
  "Stopzetten.": [
    "Ervoor zorgen dat iets ophoudt.",
    "Прекращать, останавливать.",
    "Припиняти, зупиняти.",
    "Put a stop to, discontinue."
  ],
  "Bevorderen.": [
    "Een activiteit of ontwikkeling helpen groeien.",
    "Содействовать, способствовать развитию.",
    "Сприяти, заохочувати розвиток.",
    "Promote, foster."
  ],
  "Tegenhouden.": [
    "Beletten dat iets doorgaat of iemand verdergaat.",
    "Препятствовать, сдерживать, останавливать.",
    "Перешкоджати, стримувати, зупиняти.",
    "Hold back, prevent."
  ],
  "Er zijn te veel medewerkers.": [
    "Er werken meer mensen dan nodig.",
    "Сотрудников слишком много.",
    "Працівників забагато.",
    "There are too many employees."
  ],
  "De medewerkers hebben weinig ervaring.": [
    "De werknemers hebben nog niet veel praktijkervaring.",
    "У сотрудников мало опыта.",
    "У працівників мало досвіду.",
    "The employees have little experience."
  ],
  "Er zijn niet genoeg medewerkers.": [
    "Er werken minder mensen dan nodig.",
    "Сотрудников недостаточно.",
    "Працівників недостатньо.",
    "There are not enough employees."
  ],
  "De medewerkers krijgen te weinig betaald.": [
    "Hun loon is te laag.",
    "Сотрудникам слишком мало платят.",
    "Працівникам замало платять.",
    "The employees are paid too little."
  ],
  "De medewerkers staken.": [
    "De werknemers stoppen tijdelijk met werken uit protest.",
    "Сотрудники бастуют.",
    "Працівники страйкують.",
    "The employees are on strike."
  ],
  "Er zijn te weinig medewerkers.": [
    "Er werken minder mensen dan nodig.",
    "Сотрудников слишком мало.",
    "Працівників замало.",
    "There are too few employees."
  ],
  "Er zijn weinig klanten.": [
    "Er komen niet veel mensen iets kopen.",
    "Мало клиентов.",
    "Мало клієнтів.",
    "There are few customers."
  ],
  "Er zijn te weinig bezoekers.": [
    "Er komen minder bezoekers dan nodig.",
    "Посетителей слишком мало.",
    "Відвідувачів замало.",
    "There are too few visitors."
  ],
  "Er is te weinig werk.": [
    "Er is onvoldoende werk te doen.",
    "Слишком мало работы.",
    "Замало роботи.",
    "There is too little work."
  ],
  "Er zijn te veel werknemers.": [
    "Er zijn meer werknemers dan nodig.",
    "Работников слишком много.",
    "Працівників забагато.",
    "There are too many workers."
  ],
  "Er zijn niet genoeg werknemers.": [
    "Er zijn onvoldoende werknemers.",
    "Работников недостаточно.",
    "Працівників недостатньо.",
    "There are not enough workers."
  ],
  "gemaakt": [
    "voltooid deelwoord van maken, bijvoorbeeld een plan gemaakt",
    "сделал, создал (maken; een plan maken — составить план)",
    "зробив, створив (maken; een plan maken — скласти план)",
    "made (maken; een plan maken — make a plan)"
  ],
  "genomen": [
    "voltooid deelwoord van nemen; een beslissing nemen",
    "взял, принял (nemen; een beslissing nemen — принять решение)",
    "взяв, ухвалив (nemen; een beslissing nemen — ухвалити рішення)",
    "taken, made (nemen; een beslissing nemen — make a decision)"
  ],
  "gedaan": [
    "voltooid deelwoord van doen, bijvoorbeeld het werk gedaan",
    "сделал (doen; het werk doen — выполнять работу)",
    "зробив (doen; het werk doen — виконувати роботу)",
    "done (doen; het werk doen — do the work)"
  ],
  "gehouden": [
    "voltooid deelwoord van houden, bijvoorbeeld een belofte gehouden",
    "держал, сдержал (houden; een belofte houden — сдержать обещание)",
    "тримав, дотримав (houden; een belofte houden — дотримати обіцянки)",
    "held, kept (houden; een belofte houden — keep a promise)"
  ],
  "Nauwelijks.": [
    "Bijna niet.",
    "Едва, почти не.",
    "Ледь, майже не.",
    "Hardly, barely."
  ],
  "Geleidelijk.": [
    "Stap voor stap; niet ineens.",
    "Постепенно, не сразу.",
    "Поступово, не відразу.",
    "Gradually, step by step."
  ],
  "Tijdelijk.": [
    "Voor een beperkte periode.",
    "Временно, на ограниченный срок.",
    "Тимчасово, на обмежений період.",
    "Temporarily."
  ],
  "Aanzienlijk.": [
    "In grote mate; vrij veel.",
    "Значительно, существенно.",
    "Значно, суттєво.",
    "Considerably, substantially."
  ],
  "Een klein beetje.": [
    "In geringe mate.",
    "Совсем немного.",
    "Зовсім трохи.",
    "A little bit."
  ],
  "Bijna niet.": [
    "Nauwelijks.",
    "Почти нет, почти не.",
    "Майже ні, майже не.",
    "Hardly, almost not."
  ],
  "In grote mate.": [
    "Aanzienlijk.",
    "В значительной степени.",
    "Значною мірою.",
    "To a large extent."
  ],
  "Binnenkort.": [
    "Over korte tijd.",
    "Скоро, в ближайшее время.",
    "Незабаром, найближчим часом.",
    "Soon."
  ],
  "Langzaam.": [
    "Met een laag tempo.",
    "Медленно.",
    "Повільно.",
    "Slowly."
  ],
  "Onverwacht veel.": [
    "Meer dan verwacht, zonder dat men dit had voorzien.",
    "Неожиданно много.",
    "Неочікувано багато.",
    "Unexpectedly much."
  ],
  "Bijna geen.": [
    "Nauwelijks iets.",
    "Почти ничего, почти никакого.",
    "Майже нічого, майже жодного.",
    "Almost none."
  ],
  "Uitsluitend tijdelijk.": [
    "Alleen voor een beperkte periode.",
    "Исключительно временно.",
    "Виключно тимчасово.",
    "Only temporarily."
  ],
  "Geleidelijk meer.": [
    "Stap voor stap steeds meer.",
    "Постепенно всё больше.",
    "Поступово дедалі більше.",
    "Gradually more."
  ],
  "Overdreven.": [
    "Sterker voorgesteld dan nodig of terecht is.",
    "Преувеличенный, чрезмерный.",
    "Перебільшений, надмірний.",
    "Exaggerated, excessive."
  ],
  "Onverwacht.": [
    "Niet voorzien of verwacht.",
    "Неожиданный, неожиданно.",
    "Неочікуваний, несподівано.",
    "Unexpected, unexpectedly."
  ],
  "Onbeleefd.": [
    "Zonder respect of goede manieren.",
    "Невежливый, грубый.",
    "Неввічливий, грубий.",
    "Impolite, rude."
  ],
  "Gerechtvaardigd.": [
    "Met een goede of geldige reden; terecht.",
    "Обоснованный, оправданный.",
    "Обґрунтований, виправданий.",
    "Justified, warranted."
  ],
  "afwegen": [
    "verschillende mogelijkheden en argumenten zorgvuldig vergelijken",
    "взвешивать, сопоставлять (voor- en nadelen afwegen — взвешивать плюсы и минусы)",
    "зважувати, зіставляти (voor- en nadelen afwegen — зважувати переваги й недоліки)",
    "weigh up, assess (voor- en nadelen afwegen — weigh the pros and cons)"
  ],
  "afleiden": [
    "een conclusie trekken uit iets; ook iemands aandacht verplaatsen",
    "выводить заключение; также отвлекать (iets uit cijfers afleiden — сделать вывод из цифр)",
    "робити висновок; також відволікати (iets uit cijfers afleiden — зробити висновок із цифр)",
    "infer, deduce; also distract (iets uit cijfers afleiden — infer from figures)"
  ],
  "afwijzen": [
    "iets of iemand niet accepteren",
    "отклонять, отвергать (een voorstel afwijzen — отклонить предложение)",
    "відхиляти, відкидати (een voorstel afwijzen — відхилити пропозицію)",
    "reject, turn down (een voorstel afwijzen — reject a proposal)"
  ],
  "afspreken": [
    "samen een afspraak of plan maken",
    "договариваться, назначать встречу (een datum afspreken — договориться о дате)",
    "домовлятися, призначати зустріч (een datum afspreken — домовитися про дату)",
    "agree, arrange (een datum afspreken — agree on a date)"
  ],
  "Onder alle omstandigheden.": [
    "Ongeacht de situatie; altijd, wat er ook gebeurt.",
    "При любых обстоятельствах.",
    "За будь-яких обставин.",
    "Under all circumstances."
  ],
  "Zonder duidelijke reden.": [
    "Zonder een reden die helder of bekend is.",
    "Без ясной причины.",
    "Без зрозумілої причини.",
    "Without a clear reason."
  ],
  "Voor de komende tijd, zonder definitief besluit.": [
    "Voor nu; er kan later nog iets veranderen.",
    "На ближайшее время, без окончательного решения.",
    "На найближчий час, без остаточного рішення.",
    "For the time being, without a final decision."
  ],
  "Voordat de voorbereidingen beginnen.": [
    "Eerder dan het begin van de voorbereidingen.",
    "До начала подготовки.",
    "До початку підготовки.",
    "Before preparations begin."
  ],
  "houden": [
    "vasthouden of in een bepaalde toestand laten: zich aan afspraken houden",
    "держать, соблюдать (zich aan afspraken houden — соблюдать договорённости)",
    "тримати, дотримуватися (zich aan afspraken houden — дотримуватися домовленостей)",
    "hold, keep (zich aan afspraken houden — stick to agreements)"
  ],
  "zijn": [
    "in een toestand verkeren; zich bewust zijn van iets",
    "быть, находиться в состоянии; zich bewust zijn van — осознавать что-либо",
    "бути, перебувати в стані; zich bewust zijn van — усвідомлювати щось",
    "be; zich bewust zijn van — be aware of something"
  ],
  "stellen": [
    "iets plaatsen, formuleren of vastleggen, bijvoorbeeld een vraag stellen",
    "ставить, формулировать (een vraag stellen — задать вопрос)",
    "ставити, формулювати (een vraag stellen — поставити запитання)",
    "set, pose (een vraag stellen — ask a question)"
  ],
  "Nieuwe voorwaarden voorstellen.": [
    "Nieuwe regels of eisen als voorstel doen.",
    "Предлагать новые условия.",
    "Пропонувати нові умови.",
    "Propose new conditions."
  ],
  "Eerdere afspraken bespreken.": [
    "Over afspraken praten die al gemaakt zijn.",
    "Обсуждать прежние договорённости.",
    "Обговорювати попередні домовленості.",
    "Discuss previous agreements."
  ],
  "Een overeenkomst beëindigen.": [
    "Een contract of afspraak tot een einde brengen.",
    "Прекращать действие соглашения.",
    "Припиняти дію угоди.",
    "Terminate an agreement."
  ],
  "Doen wat hij heeft beloofd.": [
    "Uitvoeren wat hij heeft toegezegd.",
    "Делать то, что он обещал.",
    "Робити те, що він пообіцяв.",
    "Do what he has promised."
  ],
  "Heel veel.": [
    "Een grote hoeveelheid.",
    "Очень много.",
    "Дуже багато.",
    "A great deal."
  ],
  "Alleen later.": [
    "Niet nu, uitsluitend op een later moment.",
    "Только позже.",
    "Лише пізніше.",
    "Only later."
  ],
  "Steeds meer.": [
    "Een hoeveelheid die blijft toenemen.",
    "Всё больше и больше.",
    "Дедалі більше.",
    "More and more."
  ],
  "Vóór de voorbereiding.": [
    "Nog voordat het voorbereiden begint.",
    "До подготовки.",
    "До підготовки.",
    "Before the preparation."
  ],
  "Zonder reden.": [
    "Zonder aanleiding of motief.",
    "Без причины.",
    "Без причини.",
    "For no reason."
  ],
  "Voor nu, zonder definitieve beslissing.": [
    "Tijdelijk; later kan een definitief besluit volgen.",
    "Пока что, без окончательного решения.",
    "Поки що, без остаточного рішення.",
    "For now, without a final decision."
  ],
  "Een afspraak afzeggen.": [
    "Laten weten dat een afspraak niet doorgaat.",
    "Отменять встречу или договорённость.",
    "Скасовувати зустріч або домовленість.",
    "Cancel an appointment or arrangement."
  ],
  "Doen wat je hebt beloofd.": [
    "Uitvoeren wat je hebt toegezegd.",
    "Делать то, что обещал.",
    "Робити те, що пообіцяв.",
    "Do what you have promised."
  ],
  "Nieuwe regels bedenken.": [
    "Nieuwe voorschriften verzinnen.",
    "Придумывать новые правила.",
    "Вигадувати нові правила.",
    "Come up with new rules."
  ],
  "Eerder vertrekken.": [
    "Op een vroeger tijdstip weggaan.",
    "Уходить или уезжать раньше.",
    "Іти або їхати раніше.",
    "Leave earlier."
  ],
  "Enorm veel.": [
    "Een uitzonderlijk grote hoeveelheid.",
    "Чрезвычайно много.",
    "Надзвичайно багато.",
    "An enormous amount."
  ],
  "Uitsluitend kort.": [
    "Alleen voor een korte tijd.",
    "Только ненадолго.",
    "Лише ненадовго.",
    "Only briefly."
  ],
  "Voor de komende tijd, nog niet definitief.": [
    "Voorlopig; het kan later veranderen.",
    "На ближайшее время, пока не окончательно.",
    "На найближчий час, ще не остаточно.",
    "For the time being, not yet final."
  ],
  "In alle gevallen.": [
    "Wat de situatie ook is.",
    "Во всех случаях.",
    "У всіх випадках.",
    "In all cases."
  ],
  "Meteen na de voorbereiding.": [
    "Direct nadat de voorbereiding klaar is.",
    "Сразу после подготовки.",
    "Відразу після підготовки.",
    "Immediately after preparation."
  ],
  "Besluiten wijzigen zonder overleg.": [
    "Beslissingen veranderen zonder er samen over te praten.",
    "Изменять решения без обсуждения.",
    "Змінювати рішення без обговорення.",
    "Change decisions without consultation."
  ],
  "Een afspraak beëindigen.": [
    "Een bestaande afspraak stopzetten.",
    "Прекращать действие договорённости.",
    "Припиняти дію домовленості.",
    "End an arrangement."
  ],
  "Uitvoeren wat is afgesproken.": [
    "Doen wat men heeft afgesproken of beloofd.",
    "Выполнять то, о чём договорились.",
    "Виконувати те, про що домовилися.",
    "Carry out what was agreed."
  ],
  "Een nieuwe afspraak plannen.": [
    "Een nieuwe ontmoeting of regeling vastleggen.",
    "Назначать новую встречу или договариваться заново.",
    "Планувати нову зустріч або домовлятися знову.",
    "Schedule a new appointment or arrangement."
  ]
});
const CHOICE_GLOSSARY_TITLE=['Betekenis van alle antwoordopties','Значения всех вариантов ответа','Значення всіх варіантів відповіді','Meanings of all answer options'];
const CHOICE_CORRECT_LABEL=['Juiste antwoord','Правильный ответ','Правильна відповідь','Correct answer'];
function choiceMeaning(option,languageIndex){return CHOICE_GLOSSARY[option]?.[languageIndex]??'';}
