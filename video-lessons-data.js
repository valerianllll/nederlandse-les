'use strict';
// Only videos approved by the teacher and exercises based on verified source material.
const vl=(nl,ru,uk,en)=>({nl,ru,uk,en});
const vw=(term,meanings,example)=>({term,meanings,example});
const vc=(prompt,options,correct,explanation)=>({type:"choice",prompt,options,correct:[correct],explanation});
const vmulti=(prompt,options,correct,explanation)=>({type:"multi",prompt,options,correct,explanation});
const vi=(prompt,answers,explanation)=>({type:"input",prompt,answers,explanation});
const vm=(prompt,answers,explanation)=>({type:"model",prompt,answers,explanation});
const VIDEO_LESSONS=[{
 id:"studie-of-stage-in-het-buitenland",published:true,level:"A2",topic:"education",grammar:["order","present","separable","other"],start:0,end:74,youtube:"83_WgpuG8XQ",
 title:"Studeren of stage lopen in het buitenland",
 description:vl("A2 aan het einde van het niveau · Wat moet je voorbereiden als je in een ander land gaat studeren of stage lopen?","Конец A2 · Что нужно подготовить перед учёбой или стажировкой за границей?","Кінець A2 · Що потрібно підготувати перед навчанням або стажуванням за кордоном?","Late A2 · What do you need to arrange before studying or doing an internship abroad?"),
 publisher:"Rijksoverheid",sourceUrl:"https://www.rijksoverheid.nl/documenten/videos/2025/02/26/video-studeren-of-stage-in-het-buitenland",
 background:"Je wilt een tijd in een ander land wonen om te studeren of ervaring op te doen. In deze informatieve video hoor je welke voorbereidingen de Rijksoverheid bespreekt. De vragen gaan over de video, niet over jouw persoonlijke situatie.",
 warmup:["In welk land zou je graag willen studeren of stage lopen? Waarom?","Wat zou je vóór vertrek moeten regelen? Noem twee dingen."],
 vocabulary:[
  vw("in het buitenland",vl("in een ander land","за границей","за кордоном","abroad"),"Mijn zus studeert in het buitenland."),
  vw("stage lopen",vl("praktijkervaring opdoen tijdens een opleiding","проходить стажировку","проходити стажування","do an internship"),"Volgend jaar loop ik stage bij een school."),
  vw("de stageplek",vl("een plaats waar je stage kunt lopen","место стажировки","місце стажування","internship placement"),"Ik zoek een stageplek in de buurt."),
  vw("regelen",vl("organiseren; ervoor zorgen dat iets in orde is","организовать, уладить","організувати, владнати","arrange; organize"),"Ik moet nog een paar dingen regelen."),
  vw("de opleiding",vl("onderwijs waarmee je kennis en vaardigheden leert","обучение, образовательная программа","навчання, освітня програма","study programme; training"),"Welke opleiding wil je volgen?"),
  vw("zich aanmelden",vl("je officieel inschrijven of opgeven","регистрироваться, подавать заявку","реєструватися, подавати заявку","register; apply"),"Ik meld me aan voor de cursus."),
  vw("de toelatingseis",vl("voorwaarde waaraan je moet voldoen om te worden toegelaten","вступительное требование","вступна вимога","admission requirement"),"De school legt de toelatingseisen uit."),
  vw("voldoen aan",vl("aan een voorwaarde of eis beantwoorden","соответствовать (требованию)","відповідати (вимозі)","meet; satisfy a requirement"),"Voldoe je aan de voorwaarden?"),
  vw("de studiefinanciering",vl("financiële ondersteuning voor een studie","финансовая поддержка для учащихся","фінансова підтримка для студентів","student finance"),"Zij zoekt informatie over studiefinanciering."),
  vw("de vergoeding",vl("geld dat je krijgt voor kosten of als compensatie","компенсация, возмещение расходов","компенсація, відшкодування витрат","allowance; reimbursement"),"Ik krijg een vergoeding voor mijn reiskosten."),
  vw("ruim van tevoren",vl("lang genoeg vóór een gebeurtenis","заблаговременно","завчасно","well in advance"),"Wij boeken de tickets ruim van tevoren."),
  vw("geldig",vl("officieel bruikbaar; nog niet verlopen","действительный","дійсний","valid"),"Is je paspoort nog geldig?"),
  vw("het visum",vl("officiële toestemming om een land in te reizen of er te verblijven","виза","віза","visa"),"Zij vraagt informatie over een visum."),
  vw("de zorgverzekering",vl("verzekering voor zorgkosten","медицинская страховка","медичне страхування","health insurance"),"Ik lees informatie over mijn zorgverzekering."),
  vw("recht hebben op",vl("iets mogen krijgen volgens regels of afspraken","иметь право на","мати право на","be entitled to"),"De medewerker heeft recht op vakantie."),
  vw("op een rij zetten",vl("informatie overzichtelijk ordenen","систематизировать, собрать по порядку","упорядкувати, зібрати докупи","organize; list clearly"),"Ik zet mijn vragen op een rij.")
 ],
 questions:[
  vc("Wat is het belangrijkste onderwerp van de video?",["Een vakantie boeken","Een studie of stage in een ander land voorbereiden","Een baan in Nederland vinden"],1,vl("De video gaat over voorbereidingen voor onderwijs of praktijkervaring in het buitenland.","Видео рассказывает о подготовке к учёбе или стажировке за границей.","Відео розповідає про підготовку до навчання або стажування за кордоном.","The video is about preparing to study or do an internship abroad.")),
  vc("Wie zoekt volgens de video een stageplek?",["De student zelf","De ambassade","De verzekeraar"],0,vl("De student zoekt zelf; de opleiding kan daarbij helpen.","Место ищет сам студент, при этом учебное заведение может помочь.","Місце шукає сам студент, а заклад освіти може допомогти.","The student searches for a placement and may ask their school for help.")),
  vc("Wat kies je eerst als je in het buitenland wilt studeren?",["Een zorgverzekeraar","Een vliegticket","Een opleiding"],2,vl("Volgens de video begin je met het kiezen van een opleiding.","Сначала предлагается выбрать образовательную программу.","Спочатку пропонують обрати освітню програму.","The video suggests choosing a study programme first.")),
  vmulti("Welke twee dingen kun je op de website van de opleiding vinden? Kies twee antwoorden.",["Hoe je je kunt aanmelden","Wat een hotelkamer kost","Welke toelatingseisen er zijn","Hoe laat het vliegtuig vertrekt"],[0,2],vl("De website geeft informatie over aanmelden en de eisen voor toelating.","На сайте учебного заведения можно найти правила подачи заявки и вступительные требования.","На сайті закладу можна знайти правила подання заявки та вступні вимоги.","The programme website explains application procedures and entry requirements.")),
  vc("Zegt de spreker dat iedere student altijd studiefinanciering krijgt?",["Ja, altijd","Nee, dat is soms mogelijk","Nee, het is nooit mogelijk"],1,vl("De spreker zegt dat dit soms mogelijk is, niet dat iedereen het krijgt.","Слово soms означает «иногда»: это не обещание для каждого студента.","Слово soms означає «іноді»: це не обіцянка для кожного студента.","Soms means sometimes; the speaker does not promise it to everyone.")),
  vmulti("Wat moet je volgens de video vóór vertrek controleren? Kies drie antwoorden.",["De geldigheid van je identiteitsdocument","Of je een visum nodig hebt","Of je zorgverzekering geldig blijft","Of je een nieuwe telefoon hebt"],[0,1,2],vl("De video noemt het identiteitsdocument, een eventueel visum en de zorgverzekering.","В видео упоминаются документ, возможная необходимость визы и медстраховка. Телефон не упоминается.","У відео згадані документ, можлива потреба у візі та медичне страхування. Телефон не згадується.","The video mentions identity documents, a possible visa requirement and health insurance, not a phone.")),
  vc("Waarom moet je aan het einde een overzicht maken?",["Omdat de benodigde voorbereidingen per situatie verschillen","Omdat iedere student precies hetzelfde moet doen","Omdat je geen opleiding meer hoeft te kiezen"],0,vl("Niet iedereen hoeft dezelfde zaken te regelen; de situatie bepaalt wat relevant is.","Не всем нужны одинаковые действия: это зависит от ситуации.","Не всім потрібні однакові дії: це залежить від ситуації.","The necessary preparations depend on the individual situation."))
 ],
 review:[
  vc("Ik wil praktijkervaring opdoen. Ik zoek daarom een …",["vergoeding","stageplek","visum"],1,vl("Een stageplek is een plaats voor praktijkervaring. Vergoeding = geld voor kosten; visum = officiële reistoestemming.","Stageplek — место стажировки; vergoeding — компенсация; visum — виза.","Stageplek — місце стажування; vergoeding — компенсація; visum — віза.","Stageplek = internship placement; vergoeding = reimbursement; visum = visa.")),
  vc("Mijn identiteitskaart is nog …; ik hoef hem nu niet te vervangen.",["geldig","in het buitenland","ruim van tevoren"],0,vl("Geldig = officieel bruikbaar. In het buitenland = in een ander land; ruim van tevoren = lang vóór iets.","Geldig — действительный; in het buitenland — за границей; ruim van tevoren — заблаговременно.","Geldig — дійсний; in het buitenland — за кордоном; ruim van tevoren — завчасно.","Geldig = valid; in het buitenland = abroad; ruim van tevoren = well in advance.")),
  vi("De cursus begint in september. Ik moet me vóór juni … (inschrijven).",["aanmelden"],vl("Zich aanmelden betekent zich opgeven. Na moet staat de infinitief.","Zich aanmelden — зарегистрироваться. После moet нужен инфинитив.","Zich aanmelden — зареєструватися. Після moet потрібен інфінітив.","Zich aanmelden means to register; use the infinitive after moet.")),
  vc("Ik betaal zelf mijn treinkaartjes. Mijn werkgever geeft mij een … voor die kosten.",["opleiding","vergoeding","toelatingseis"],1,vl("Vergoeding is geld voor gemaakte kosten. Opleiding = studie; toelatingseis = voorwaarde voor toelating.","Vergoeding — компенсация расходов; opleiding — программа обучения; toelatingseis — вступительное требование.","Vergoeding — компенсація витрат; opleiding — освітня програма; toelatingseis — вступна вимога.","Vergoeding = reimbursement; opleiding = study programme; toelatingseis = entry requirement.")),
  vi("De school heeft regels. Je moet voldoen … die regels.",["aan"],vl("De vaste combinatie is voldoen aan.","Устойчивое сочетание: voldoen aan — соответствовать.","Стале сполучення: voldoen aan — відповідати.","The fixed combination is voldoen aan (meet a requirement).")),
  vc("Welke uitdrukking betekent dat je iets lang vóór een gebeurtenis doet?",["recht hebben op","op een rij zetten","ruim van tevoren"],2,vl("Ruim van tevoren = lang vóór iets. Recht hebben op = iets mogen krijgen; op een rij zetten = ordenen.","Ruim van tevoren — заблаговременно; recht hebben op — иметь право на; op een rij zetten — упорядочить.","Ruim van tevoren — завчасно; recht hebben op — мати право на; op een rij zetten — упорядкувати.","Ruim van tevoren = well in advance; recht hebben op = be entitled to; op een rij zetten = organize.")),
  vi("Ik maak een lijstje met alles wat ik nog moet … (organiseren).",["regelen"],vl("Regelen betekent hier organiseren of in orde maken.","Regelen здесь означает организовать или уладить.","Regelen тут означає організувати або владнати.","Regelen means arranging or getting something in order.")),
  vc("De school geeft aan welke voorwaarden je moet vervullen om te kunnen beginnen. Hoe heten die?",["toelatingseisen","stageplekken","zorgverzekeringen"],0,vl("Toelatingseisen zijn voorwaarden voor toelating. Stageplekken zijn plaatsen voor stages; zorgverzekeringen dekken zorgkosten.","Toelatingseisen — вступительные требования; stageplekken — места стажировок; zorgverzekeringen — медицинские страховки.","Toelatingseisen — вступні вимоги; stageplekken — місця стажування; zorgverzekeringen — медичні страховки.","Toelatingseisen = admission requirements; stageplekken = placements; zorgverzekeringen = health insurance policies."))
 ],
 grammarExercises:[
  vc("Kies de juiste zin.",["Als ik naar België ga, ik zoek een stageplek.","Als ik naar België ga, zoek ik een stageplek.","Als ik ga naar België, ik een stageplek zoek."],1,vl("In de als-bijzin staat de persoonsvorm achteraan; in de volgende hoofdzin komt de persoonsvorm vóór het onderwerp.","В придаточном с als личная форма глагола в конце; в следующем главном предложении глагол стоит перед подлежащим.","У підрядному з als особова форма дієслова в кінці; у наступному головному — перед підметом.","The finite verb goes to the end of the als-clause; the following main clause has inversion.")),
  vc("Welke zin heeft de juiste woordvolgorde na moeten?",["Je moet zoeken een opleiding.","Je moet een opleiding zoekt.","Je moet een opleiding zoeken."],2,vl("Na moeten gebruik je de infinitief; in deze hoofdzin staat zoeken aan het einde.","После moeten используется инфинитив; в этом главном предложении zoeken стоит в конце.","Після moeten вживається інфінітив; у цьому головному реченні zoeken стоїть у кінці.","After moeten use an infinitive; zoeken goes at the end of this main clause.")),
  vi("Ik controleer of mijn paspoort nog … (geldig zijn).",["geldig is"],vl("Of leidt hier een indirecte vraag in. De persoonsvorm is staat aan het einde.","Of вводит косвенный вопрос; личная форма is стоит в конце.","Of вводить непряме питання; особова форма is стоїть у кінці.","Of introduces an indirect question; the finite verb is goes last.")),
  vc("Kies de juiste zin met een scheidbaar werkwoord.",["Ik meld me morgen aan.","Ik aanmelden me morgen.","Ik meld aan me morgen."],0,vl("Aanmelden is scheidbaar: in de hoofdzin staat meld op de tweede plaats en aan aan het einde.","Aanmelden — разделяемый глагол: meld на втором месте, приставка aan — в конце.","Aanmelden — відокремлюване дієслово: meld на другому місці, aan — у кінці.","Aanmelden is separable: meld is second and aan goes at the end.")),
  vc("Ik weet niet … ik me moet aanmelden.",["wanneer moet","wanneer","wanneer ik"],1,vl("Na wanneer staat het onderwerp ik, gevolgd door de rest van de bijzin. Moet aanmelden staat achteraan.","После wanneer следует подлежащее ik, затем остальная часть придаточного. Moet aanmelden в конце.","Після wanneer стоїть підмет ik, далі решта підрядного речення. Moet aanmelden — у кінці.","After wanneer comes the subject ik. Moet aanmelden is at the end of the subordinate clause.")),
  vi("Morgen … ik mijn opleiding. (kiezen)",["kies"],vl("Morgen staat vooraan; de persoonsvorm kies komt op de tweede plaats, vóór ik.","Morgen стоит в начале, затем личная форма kies на втором месте перед ik.","Morgen стоїть на початку, далі особова форма kies на другому місці перед ik.","Morgen occupies the first position; kies comes second, before ik."))
 ],
 sentences:[
  vm("ik / moeten / een stageplek / zoeken",["Ik moet een stageplek zoeken."],vl("Moet + infinitief zoeken. De infinitief staat achteraan.","Moet + инфинитив zoeken. Инфинитив в конце.","Moet + інфінітив zoeken. Інфінітив у кінці.","Moet + infinitive zoeken, at the end.")),
  vm("morgen / ik / zich aanmelden / voor de opleiding",["Morgen meld ik me aan voor de opleiding.","Morgen meld ik me voor de opleiding aan."],vl("Morgen leidt tot inversie; aanmelden is scheidbaar.","После morgen — инверсия; aanmelden разделяется.","Після morgen — інверсія; aanmelden відокремлюється.","Morgen triggers inversion; aanmelden is separable.")),
  vm("als / ik / in het buitenland / studeren / ik / veel / leren",["Als ik in het buitenland studeer, leer ik veel."],vl("Persoonsvorm achteraan in de als-bijzin, gevolgd door inversie.","В придаточном с als глагол в конце, затем инверсия.","У підрядному з als дієслово в кінці, далі інверсія.","Put the verb last in the als-clause, then use inversion.")),
  vm("ik / willen / weten / of / mijn identiteitskaart / nog / geldig / zijn",["Ik wil weten of mijn identiteitskaart nog geldig is."],vl("De indirecte vraag met of heeft de persoonsvorm aan het einde.","В косвенном вопросе с of личная форма в конце.","У непрямому питанні з of особова форма в кінці.","In the indirect question with of, the finite verb goes last."))
 ],
 repeat:[
  {start:0,end:9,text:"Wil je in het buitenland studeren of stage lopen? In deze video vind je een aantal belangrijke zaken die je moet weten en regelen."},
  {start:23,end:33,text:"Op de website van de opleiding vind je hoe en wanneer je je moet aanmelden en of je aan toelatingseisen moet voldoen, zoals het spreken van de taal."},
  {start:33,end:39,text:"Soms kun je ook studiefinanciering of een ov-vergoeding krijgen als je in het buitenland studeert."},
  {start:39,end:47,text:"Check ruim van tevoren of je paspoort of identiteitskaart geldig is en of je een visum nodig hebt."},
  {start:47,end:51,text:"Controleer ook of je Nederlandse zorgverzekering geldig blijft."},
  {start:67,end:74,text:"Zo heb je alle regelzaken duidelijk op een rij."}
 ],
 discussion:["Zou jij in het buitenland willen studeren of stage lopen? Leg uit waarom wel of niet.","Wat is voor jou belangrijk bij het kiezen van een stageplek?","Welke drie dingen zou je ruim van tevoren regelen?","Hoe zou je je voorbereiden op een gesprek met een buitenlandse school?","Wat zou volgens jou het grootste voordeel van studeren in een ander land zijn?"],
 // The transcript is the official text released on Rijksoverheid.nl under its
 // CC0 text policy, not a scraped third-party transcript. The video itself stays
 // hosted by the official YouTube channel. Independent learning material.
 transcriptAllowed:true,
 transcript:"Wil je in het buitenland studeren of stage lopen? In deze video vind je een aantal belangrijke zaken die je moet weten en regelen.\n\nAls je stage wilt lopen in het buitenland, moet je zelf een stageplek zoeken. Doe dit online of vraag je opleiding om je te helpen.\n\nWil je een studie doen in het buitenland? Kies dan eerst een opleiding. Op de website van de opleiding vind je hoe en wanneer je je moet aanmelden en of je aan toelatingseisen moet voldoen, zoals het spreken van de taal.\n\nSoms kun je ook studiefinanciering of een ov-vergoeding krijgen als je in het buitenland studeert. Check ruim van tevoren of je paspoort of identiteitskaart geldig is en of je een visum nodig hebt.\n\nControleer ook of je Nederlandse zorgverzekering geldig blijft.\n\nWelke andere zaken je moet weten en regelen, verschilt per situatie. Ook heb je misschien recht op vergoedingen. Maak een overzicht voor jouw situatie op rijksoverheid.nl/studereninhetbuitenland of bel 1400. Zo heb je alle regelzaken duidelijk op een rij.\n\nDe Rijksoverheid. Voor Nederland"
}];

// Independent A2 lesson; source description verified, audio not verified.
VIDEO_LESSONS.push({
  "id": "buren-en-kennismaken",
  "published": true,
  "level": "A2",
  "topic": "daily",
  "grammar": [
    "past",
    "order",
    "prepositions",
    "other"
  ],
  "start": 0,
  "end": 125,
  "youtube": "l1XxSAL7nW4",
  "title": "Buren en kennismaken",
  "description": {
    "nl": "40–60 minuten oefenen · Een buurtcamping in Amsterdam.",
    "ru": "40–60 минут практики · Кемпинг для соседей в Амстердаме.",
    "uk": "40–60 хвилин практики · Кемпінг для сусідів в Амстердамі.",
    "en": "40–60 minutes of practice · A neighbourhood campsite in Amsterdam."
  },
  "publisher": "AT5",
  "sourceUrl": "https://www.youtube.com/watch?v=l1XxSAL7nW4",
  "background": {
    "nl": "Bekijk de reportage eerst helemaal. Kijk daarna opnieuw naar de aangegeven fragmenten. De vragen gaan over duidelijke informatie in de automatische ondertiteling. Bij twijfel kun je de ondertiteling inschakelen.",
    "ru": "Сначала посмотри репортаж целиком, затем пересмотри указанные фрагменты. Вопросы основаны на однозначной информации из автоматических субтитров. При необходимости включи субтитры.",
    "uk": "Спочатку переглянь репортаж повністю, потім зазначені фрагменти. Запитання спираються на однозначну інформацію з автоматичних субтитрів. За потреби увімкни субтитри.",
    "en": "Watch the whole report first, then revisit the indicated sections. Questions use unambiguous information from the automatic captions. Enable captions if needed."
  },
  "warmup": [
    "Ken je je buren goed?",
    "Waar ontmoet je nieuwe mensen?",
    "Wat doe je graag samen met anderen?",
    "Heb je ooit gekampeerd?",
    "Wat verwacht je van een buurtcamping?"
  ],
  "vocabulary": [
    {
      "term": "elkaar ontmoeten",
      "meanings": {
        "nl": "samenkomen en contact hebben",
        "ru": "встречаться друг с другом",
        "uk": "зустрічатися одне з одним",
        "en": "meet each other"
      },
      "example": "We ontmoeten elkaar in het park."
    },
    {
      "term": "ontstaan",
      "meanings": {
        "nl": "beginnen te bestaan",
        "ru": "возникать",
        "uk": "виникати",
        "en": "come into being"
      },
      "example": "Zo is onze vriendschap ontstaan."
    },
    {
      "term": "het doel",
      "meanings": {
        "nl": "wat je wilt bereiken",
        "ru": "цель",
        "uk": "мета",
        "en": "goal"
      },
      "example": "Mijn doel is beter Nederlands spreken."
    },
    {
      "term": "plaats zijn voor",
      "meanings": {
        "nl": "genoeg ruimte hebben voor",
        "ru": "иметься место для",
        "uk": "бути місцю для",
        "en": "have room for"
      },
      "example": "Er is plaats voor zes personen."
    },
    {
      "term": "voornamelijk",
      "meanings": {
        "nl": "vooral",
        "ru": "преимущественно",
        "uk": "переважно",
        "en": "mainly"
      },
      "example": "Hier wonen voornamelijk gezinnen."
    },
    {
      "term": "door elkaar",
      "meanings": {
        "nl": "gemengd",
        "ru": "вперемешку",
        "uk": "упереміш",
        "en": "mixed together"
      },
      "example": "De kaarten liggen door elkaar."
    },
    {
      "term": "dicht bij elkaar",
      "meanings": {
        "nl": "niet ver van elkaar",
        "ru": "близко друг к другу",
        "uk": "близько одне до одного",
        "en": "close to each other"
      },
      "example": "Wij wonen dicht bij elkaar."
    },
    {
      "term": "blijken te",
      "meanings": {
        "nl": "naar later duidelijk wordt",
        "ru": "как выясняется",
        "uk": "як з'ясовується",
        "en": "turn out to"
      },
      "example": "Ze blijken dezelfde hobby te hebben."
    },
    {
      "term": "kamperen",
      "meanings": {
        "nl": "op een camping verblijven",
        "ru": "отдыхать в палатке или кемпинге",
        "uk": "відпочивати в кемпінгу",
        "en": "camp"
      },
      "example": "Wij gaan in de zomer kamperen."
    },
    {
      "term": "de tent",
      "meanings": {
        "nl": "een tijdelijk verblijf van doek",
        "ru": "палатка",
        "uk": "намет",
        "en": "tent"
      },
      "example": "We zetten de tent op."
    },
    {
      "term": "voor het eerst",
      "meanings": {
        "nl": "nog nooit eerder",
        "ru": "впервые",
        "uk": "вперше",
        "en": "for the first time"
      },
      "example": "Ik ga voor het eerst alleen op reis."
    },
    {
      "term": "de zon komt op",
      "meanings": {
        "nl": "het wordt licht doordat de zon verschijnt",
        "ru": "солнце восходит",
        "uk": "сонце сходить",
        "en": "the sun rises"
      },
      "example": "In de zomer komt de zon vroeg op."
    },
    {
      "term": "de frisse lucht",
      "meanings": {
        "nl": "schone, koele buitenlucht",
        "ru": "свежий воздух",
        "uk": "свіже повітря",
        "en": "fresh air"
      },
      "example": "Ik ga even naar buiten voor wat frisse lucht."
    },
    {
      "term": "het weer meehebben",
      "meanings": {
        "nl": "geluk hebben met het weer",
        "ru": "повезло с погодой",
        "uk": "пощастило з погодою",
        "en": "be lucky with the weather"
      },
      "example": "We hebben het weer mee tijdens onze vakantie."
    },
    {
      "term": "het zit mee",
      "meanings": {
        "nl": "het gaat beter of makkelijker dan verwacht",
        "ru": "всё складывается удачно",
        "uk": "усе складається вдало",
        "en": "things are going well"
      },
      "example": "Vandaag zit alles mee."
    },
    {
      "term": "de voorspelling",
      "meanings": {
        "nl": "wat iemand verwacht dat er gaat gebeuren",
        "ru": "прогноз",
        "uk": "прогноз",
        "en": "forecast; prediction"
      },
      "example": "De voorspelling voor morgen is goed."
    },
    {
      "term": "met als doel",
      "meanings": {
        "nl": "om iets te bereiken",
        "ru": "с целью",
        "uk": "з метою",
        "en": "with the aim of"
      },
      "example": "We organiseren een feest met als doel elkaar beter te leren kennen."
    },
    {
      "term": "geen idee hebben",
      "meanings": {
        "nl": "iets niet weten",
        "ru": "не иметь понятия",
        "uk": "не мати уявлення",
        "en": "have no idea"
      },
      "example": "Ik heb geen idee hoe laat hij komt."
    },
    {
      "term": "roosteren",
      "meanings": {
        "nl": "eten boven hitte bruin maken",
        "ru": "поджаривать",
        "uk": "підсмажувати",
        "en": "toast; roast"
      },
      "example": "We roosteren marshmallows boven het vuur."
    },
    {
      "term": "de vonkjes springen over",
      "meanings": {
        "nl": "er ontstaat romantische belangstelling",
        "ru": "между людьми проскакивает искра",
        "uk": "між людьми пробігає іскра",
        "en": "sparks fly"
      },
      "example": "Tijdens hun eerste afspraak sprongen de vonkjes over."
    }
  ],
  "questions": [
    {
      "type": "choice",
      "prompt": "Wat is het hoofdonderwerp?",
      "options": [
        "Een nieuwe zwemschool",
        "Een camping waar buren contact maken",
        "Een reis naar het buitenland"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Het gaat om contact tussen buurtbewoners.",
        "ru": "Речь о знакомстве жителей района.",
        "uk": "Йдеться про знайомство мешканців району.",
        "en": "The topic is contact between neighbours."
      }
    },
    {
      "type": "choice",
      "prompt": "In welke stad speelt het verhaal?",
      "options": [
        "Amsterdam",
        "Utrecht",
        "Rotterdam"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Het Marineterrein ligt in Amsterdam.",
        "ru": "Место находится в Амстердаме.",
        "uk": "Місце розташоване в Амстердамі.",
        "en": "The location is in Amsterdam."
      }
    },
    {
      "type": "choice",
      "prompt": "Voor wie is de camping vooral georganiseerd?",
      "options": [
        "Voor toeristen uit het buitenland",
        "Voor studenten van één school",
        "Voor mensen uit de buurt"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "De doelgroep bestaat uit buurtbewoners.",
        "ru": "Целевая группа — местные жители.",
        "uk": "Цільова група — місцеві мешканці.",
        "en": "The target group is local residents."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat wil de organisatie bereiken?",
      "options": [
        "Dat buren elkaar leren kennen",
        "Dat iedereen leert zwemmen",
        "Dat mensen verhuizen"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Het initiatief brengt buren samen.",
        "ru": "Инициатива объединяет соседей.",
        "uk": "Ініціатива об'єднує сусідів.",
        "en": "The initiative brings neighbours together."
      }
    },
    {
      "type": "choice",
      "prompt": "0:10–0:18 · Hoeveel tenten kunnen er staan?",
      "options": [
        "45",
        "55",
        "65"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Er is ruimte voor 55 tenten.",
        "ru": "В репортаже указано 55 палаток.",
        "uk": "У репортажі зазначено 55 наметів.",
        "en": "The report states there is room for 55 tents."
      }
    },
    {
      "type": "choice",
      "prompt": "0:10–0:18 · Hoe vaak is de camping op deze plek georganiseerd?",
      "options": [
        "Voor de eerste keer",
        "Voor de derde keer",
        "Voor de tweede keer"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Dit is de tweede editie op deze plek.",
        "ru": "На этом месте кемпинг организован во второй раз.",
        "uk": "На цьому місці кемпінг організовано вдруге.",
        "en": "This is the second edition at this location."
      }
    },
    {
      "type": "choice",
      "prompt": "1:04–1:13 · Hoe lang geleden is de buurtcamping in Amsterdam ontstaan?",
      "options": [
        "Tien jaar geleden",
        "Twee jaar geleden",
        "Vijf jaar geleden"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "De spreker noemt tien jaar.",
        "ru": "Говорящий называет десять лет.",
        "uk": "Мовець називає десять років.",
        "en": "The speaker mentions ten years."
      }
    },
    {
      "type": "choice",
      "prompt": "1:04–1:22 · Komen er mensen met verschillende achtergronden?",
      "options": [
        "Nee",
        "Ja"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "De camping brengt verschillende culturen samen.",
        "ru": "Кемпинг объединяет разные культуры.",
        "uk": "Кемпінг об'єднує різні культури.",
        "en": "The campsite brings different cultures together."
      }
    },
    {
      "type": "choice",
      "prompt": "1:13–1:22 · Wat ontdekken sommige deelnemers?",
      "options": [
        "Dat ze ver van elkaar wonen",
        "Dat ze op dezelfde school zitten",
        "Dat ze dicht bij elkaar wonen"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Sommige deelnemers blijken bijna buren te zijn.",
        "ru": "Некоторые участники обнаруживают, что живут рядом.",
        "uk": "Деякі учасники з'ясовують, що живуть поруч.",
        "en": "Some participants discover they live close together."
      }
    }
  ],
  "review": [
    {
      "type": "choice",
      "prompt": "Deze activiteit is … voor kinderen.",
      "explanation": {
        "nl": "gemaakt of georganiseerd zijn voor",
        "ru": "предназначаться для",
        "uk": "бути призначеним для",
        "en": "be intended for"
      },
      "options": [
        "gemaakt",
        "bedoeld",
        "gebeurd"
      ],
      "correct": [
        1
      ]
    },
    {
      "type": "choice",
      "prompt": "Ik moet nog … aan mijn nieuwe huis.",
      "explanation": {
        "nl": "iets langzaam normaal gaan vinden",
        "ru": "привыкать к",
        "uk": "звикати до",
        "en": "get used to"
      },
      "options": [
        "ontmoeten",
        "ontstaan",
        "wennen"
      ],
      "correct": [
        2
      ]
    },
    {
      "type": "choice",
      "prompt": "Er is … voor vier personen.",
      "explanation": {
        "nl": "genoeg ruimte hebben voor",
        "ru": "иметься место для",
        "uk": "бути місцю для",
        "en": "have room for"
      },
      "options": [
        "plaats",
        "doel",
        "idee"
      ],
      "correct": [
        0
      ]
    },
    {
      "type": "input",
      "prompt": "Mijn … is om mijn diploma te halen.",
      "answers": [
        "doel"
      ],
      "explanation": {
        "nl": "wat je wilt bereiken",
        "ru": "цель",
        "uk": "мета",
        "en": "goal"
      }
    },
    {
      "type": "choice",
      "prompt": "We slapen vannacht in een … .",
      "explanation": {
        "nl": "een tijdelijk verblijf van doek",
        "ru": "палатка",
        "uk": "намет",
        "en": "tent"
      },
      "options": [
        "voorspelling",
        "tent",
        "ontmoeting"
      ],
      "correct": [
        1
      ]
    },
    {
      "type": "choice",
      "prompt": "De papieren liggen … elkaar.",
      "explanation": {
        "nl": "gemengd",
        "ru": "вперемешку",
        "uk": "упереміш",
        "en": "mixed together"
      },
      "options": [
        "bij",
        "met",
        "door"
      ],
      "correct": [
        2
      ]
    },
    {
      "type": "input",
      "prompt": "Wij wonen dicht … elkaar.",
      "answers": [
        "bij"
      ],
      "explanation": {
        "nl": "niet ver van elkaar",
        "ru": "близко друг к другу",
        "uk": "близько одне до одного",
        "en": "close to each other"
      }
    },
    {
      "type": "choice",
      "prompt": "De meeste bezoekers zijn ouders. Er komen … ouders.",
      "explanation": {
        "nl": "vooral",
        "ru": "преимущественно",
        "uk": "переважно",
        "en": "mainly"
      },
      "options": [
        "voornamelijk",
        "nooit",
        "zelden"
      ],
      "correct": [
        0
      ]
    },
    {
      "type": "choice",
      "prompt": "In de zomer gaan we op een camping … .",
      "explanation": {
        "nl": "op een camping verblijven",
        "ru": "отдыхать в палатке или кемпинге",
        "uk": "відпочивати в кемпінгу",
        "en": "camp"
      },
      "options": [
        "roosteren",
        "kamperen",
        "ontstaan"
      ],
      "correct": [
        1
      ]
    },
    {
      "type": "choice",
      "prompt": "Onze vriendschap is op school … .",
      "explanation": {
        "nl": "beginnen te bestaan",
        "ru": "возникать",
        "uk": "виникати",
        "en": "come into being"
      },
      "options": [
        "ontstaan",
        "ontmoet",
        "geroosterd"
      ],
      "correct": [
        0
      ]
    },
    {
      "type": "input",
      "prompt": "We kennen … al tien jaar.",
      "answers": [
        "elkaar"
      ],
      "explanation": {
        "nl": "samenkomen en contact hebben",
        "ru": "встречаться друг с другом",
        "uk": "зустрічатися одне з одним",
        "en": "meet each other"
      }
    },
    {
      "type": "choice",
      "prompt": "Dit is mijn … keer in Nederland.",
      "explanation": {
        "nl": "iets nog niet eerder gedaan hebben",
        "ru": "первый раз",
        "uk": "перший раз",
        "en": "the first time"
      },
      "options": [
        "laatste",
        "tweede",
        "eerste"
      ],
      "correct": [
        2
      ]
    },
    {
      "type": "choice",
      "prompt": "Ze … dezelfde docent te hebben. (blijken)",
      "explanation": {
        "nl": "naar later duidelijk wordt",
        "ru": "как выясняется",
        "uk": "як з'ясовується",
        "en": "turn out to"
      },
      "options": [
        "ontmoeten",
        "blijken",
        "roosteren"
      ],
      "correct": [
        1
      ]
    },
    {
      "type": "input",
      "prompt": "Ik bezoek Parijs … het eerst.",
      "answers": [
        "voor"
      ],
      "explanation": {
        "nl": "nog nooit eerder",
        "ru": "впервые",
        "uk": "вперше",
        "en": "for the first time"
      }
    },
    {
      "type": "choice",
      "prompt": "Het regent niet tijdens ons feest. We hebben het weer … .",
      "explanation": {
        "nl": "geluk hebben met het weer",
        "ru": "повезло с погодой",
        "uk": "пощастило з погодою",
        "en": "be lucky with the weather"
      },
      "options": [
        "tegen",
        "mee",
        "op"
      ],
      "correct": [
        1
      ]
    },
    {
      "type": "input",
      "prompt": "Alles gaat vandaag goed. Het zit … .",
      "answers": [
        "mee"
      ],
      "explanation": {
        "nl": "het gaat beter of makkelijker dan verwacht",
        "ru": "всё складывается удачно",
        "uk": "усе складається вдало",
        "en": "things are going well"
      }
    },
    {
      "type": "choice",
      "prompt": "Ik weet het echt niet. Ik heb geen … .",
      "explanation": {
        "nl": "iets niet weten",
        "ru": "не иметь понятия",
        "uk": "не мати уявлення",
        "en": "have no idea"
      },
      "options": [
        "plaats",
        "doel",
        "idee"
      ],
      "correct": [
        2
      ]
    },
    {
      "type": "choice",
      "prompt": "Volgens de … gaat het morgen regenen.",
      "explanation": {
        "nl": "wat iemand verwacht dat er gaat gebeuren",
        "ru": "прогноз",
        "uk": "прогноз",
        "en": "forecast; prediction"
      },
      "options": [
        "voorspelling",
        "ontmoeting",
        "tent"
      ],
      "correct": [
        0
      ]
    },
    {
      "type": "input",
      "prompt": "We gaan naar buiten voor wat … lucht.",
      "answers": [
        "frisse"
      ],
      "explanation": {
        "nl": "schone, koele buitenlucht",
        "ru": "свежий воздух",
        "uk": "свіже повітря",
        "en": "fresh air"
      }
    },
    {
      "type": "choice",
      "prompt": "We organiseren een bijeenkomst met als … nieuwe mensen te ontmoeten.",
      "explanation": {
        "nl": "om iets te bereiken",
        "ru": "с целью",
        "uk": "з метою",
        "en": "with the aim of"
      },
      "options": [
        "doel",
        "weer",
        "idee"
      ],
      "correct": [
        0
      ]
    },
    {
      "type": "choice",
      "prompt": "We gaan marshmallows boven het vuur … .",
      "explanation": {
        "nl": "eten boven hitte bruin maken",
        "ru": "поджаривать",
        "uk": "підсмажувати",
        "en": "toast; roast"
      },
      "options": [
        "kamperen",
        "roosteren",
        "ontmoeten"
      ],
      "correct": [
        1
      ]
    }
  ],
  "grammarExercises": [
    {
      "type": "choice",
      "prompt": "Wij helpen … .",
      "explanation": {
        "nl": "Elkaar gebruik je bij een wederzijdse handeling.",
        "ru": "Elkaar обозначает взаимное действие.",
        "uk": "Elkaar позначає взаємну дію.",
        "en": "Elkaar expresses a reciprocal action."
      },
      "options": [
        "elkaar",
        "zichzelf",
        "onszelf"
      ],
      "correct": [
        0
      ]
    },
    {
      "type": "choice",
      "prompt": "Ik moet wennen … het weer.",
      "explanation": {
        "nl": "De vaste combinatie is wennen aan.",
        "ru": "Устойчивое сочетание wennen aan.",
        "uk": "Стале сполучення wennen aan.",
        "en": "The fixed combination is wennen aan."
      },
      "options": [
        "voor",
        "aan",
        "bij"
      ],
      "correct": [
        1
      ]
    },
    {
      "type": "input",
      "prompt": "De les is bedoeld … beginners.",
      "answers": [
        "voor"
      ],
      "explanation": {
        "nl": "Bedoeld zijn voor geeft de doelgroep aan.",
        "ru": "Voor указывает на целевую группу.",
        "uk": "Voor указує на цільову групу.",
        "en": "Voor introduces the target group."
      }
    },
    {
      "type": "choice",
      "prompt": "Er is plaats … tien mensen.",
      "explanation": {
        "nl": "Plaats voor betekent ruimte voor.",
        "ru": "Plaats voor — место для.",
        "uk": "Plaats voor — місце для.",
        "en": "Plaats voor means room for."
      },
      "options": [
        "met",
        "aan",
        "voor"
      ],
      "correct": [
        2
      ]
    },
    {
      "type": "choice",
      "prompt": "Gisteren … ik mijn nieuwe buurman ontmoet.",
      "explanation": {
        "nl": "Ontmoeten krijgt hebben in het perfectum.",
        "ru": "В перфекте ontmoeten употребляется с hebben.",
        "uk": "У перфекті ontmoeten вживається з hebben.",
        "en": "Ontmoeten takes hebben in the perfect tense."
      },
      "options": [
        "ben",
        "heb",
        "had"
      ],
      "correct": [
        1
      ]
    },
    {
      "type": "choice",
      "prompt": "Onze club … vorig jaar ontstaan.",
      "explanation": {
        "nl": "Ontstaan krijgt zijn in het perfectum.",
        "ru": "В перфекте ontstaan употребляется с zijn.",
        "uk": "У перфекті ontstaan вживається з zijn.",
        "en": "Ontstaan takes zijn in the perfect tense."
      },
      "options": [
        "heeft",
        "hebben",
        "is"
      ],
      "correct": [
        2
      ]
    },
    {
      "type": "input",
      "prompt": "Wij hebben elkaar gisteren leren … .",
      "answers": [
        "kennen"
      ],
      "explanation": {
        "nl": "Leren kennen betekent kennismaken.",
        "ru": "Leren kennen — познакомиться.",
        "uk": "Leren kennen — познайомитися.",
        "en": "Leren kennen means get to know."
      }
    },
    {
      "type": "input",
      "prompt": "Morgen … ik mijn buren. (ontmoeten)",
      "answers": [
        "ontmoet"
      ],
      "explanation": {
        "nl": "Na morgen volgt de persoonsvorm.",
        "ru": "После morgen стоит личная форма глагола.",
        "uk": "Після morgen стоїть особова форма дієслова.",
        "en": "The finite verb follows morgen."
      }
    }
  ],
  "sentences": [
    {
      "type": "model",
      "prompt": "wij / elkaar / in het park / ontmoeten",
      "answers": [
        "Wij ontmoeten elkaar in het park."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни свой ответ с примером.",
        "uk": "Порівняй свою відповідь із прикладом.",
        "en": "Compare your answer with the model."
      }
    },
    {
      "type": "model",
      "prompt": "morgen / ik / mijn buren / bezoeken",
      "answers": [
        "Morgen bezoek ik mijn buren."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни свой ответ с примером.",
        "uk": "Порівняй свою відповідь із прикладом.",
        "en": "Compare your answer with the model."
      }
    },
    {
      "type": "model",
      "prompt": "de activiteit / bedoeld zijn / voor / buurtbewoners",
      "answers": [
        "De activiteit is bedoeld voor buurtbewoners."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни свой ответ с примером.",
        "uk": "Порівняй свою відповідь із прикладом.",
        "en": "Compare your answer with the model."
      }
    },
    {
      "type": "model",
      "prompt": "ik / moeten / wennen aan / mijn nieuwe buurt",
      "answers": [
        "Ik moet wennen aan mijn nieuwe buurt."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни свой ответ с примером.",
        "uk": "Порівняй свою відповідь із прикладом.",
        "en": "Compare your answer with the model."
      }
    },
    {
      "type": "model",
      "prompt": "er / zijn / plaats / voor / vijf tenten",
      "answers": [
        "Er is plaats voor vijf tenten."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни свой ответ с примером.",
        "uk": "Порівняй свою відповідь із прикладом.",
        "en": "Compare your answer with the model."
      }
    },
    {
      "type": "model",
      "prompt": "gisteren / wij / elkaar / helpen (perfectum)",
      "answers": [
        "Gisteren hebben wij elkaar geholpen."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни свой ответ с примером.",
        "uk": "Порівняй свою відповідь із прикладом.",
        "en": "Compare your answer with the model."
      }
    },
    {
      "type": "model",
      "prompt": "Schrijf een uitnodiging van drie zinnen voor een buurtfeest.",
      "answers": [
        "Hoi buren! Zaterdag organiseren we een buurtfeest. Komen jullie ook?"
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни свой ответ с примером.",
        "uk": "Порівняй свою відповідь із прикладом.",
        "en": "Compare your answer with the model."
      }
    },
    {
      "type": "model",
      "prompt": "Schrijf drie zinnen over je eerste ontmoeting met een buur.",
      "answers": [
        "Ik heb mijn buurvrouw op straat ontmoet. We hebben samen koffie gedronken. Nu kennen we elkaar beter."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни свой ответ с примером.",
        "uk": "Порівняй свою відповідь із прикладом.",
        "en": "Compare your answer with the model."
      }
    }
  ],
  "repeat": [],
  "discussion": [
    "Hoe heb je je buren leren kennen?",
    "Wat vind je belangrijk aan een goede buur?",
    "Waaraan moest je wennen in een nieuwe omgeving?",
    "Zou je op een buurtcamping willen slapen? Waarom?",
    "Welke activiteit zou jij voor je buurt organiseren?",
    "Hoe kun je iemand uitnodigen die je nog niet kent?",
    "Bedenk samen drie regels voor een gezellige buurtcamping.",
    "Vertel in vijf zinnen wat je van de reportage hebt begrepen."
  ],
  "transcriptAllowed": false,
  "transcriptSummary": "0:00–0:18 — Midden in Amsterdam, op het Marineterrein, is een bijzondere camping geopend. Het is geen gewone vakantiecamping: de buurtcamping is vooral bedoeld voor mensen uit de buurt, zodat buren elkaar kunnen ontmoeten. Op deze locatie wordt de camping voor de tweede keer georganiseerd. Er is plaats voor 55 tenten.\n\n0:18–0:35 — De bezoekers vertellen over hun nacht. Een vrouw kampeert voor het eerst en heeft niet de hele nacht geslapen. Toch vindt ze het bijzonder om buiten wakker te worden. De frisse lucht en het buiten zijn zijn ook leuk voor de kinderen.\n\n0:35–1:04 — Na het slapen kunnen de bezoekers ontbijten. Er staan verschillende activiteiten op het programma, bijvoorbeeld yoga. De weersvoorspellingen waren niet zo goed, maar gelukkig hebben de bezoekers het weer mee: de zon schijnt en alles verloopt goed.\n\n1:04–1:22 — De buurtcamping in Amsterdam is tien jaar vóór deze reportage ontstaan. Het doel van het initiatief is dat buurtbewoners elkaar leren kennen. Er komen mensen met verschillende culturele achtergronden en nationaliteiten. De meeste deelnemers komen uit de buurt. Sommige mensen kennen elkaar nog niet, maar ontdekken tijdens het kamperen dat ze heel dicht bij elkaar wonen.\n\n1:22–1:39 — Soms ontstaat er zelfs een romantische relatie op de camping. Ook de kinderen maken nieuwe vriendinnen. Ze vertellen enthousiast over hun nieuwe contacten.\n\n1:39–2:05 — Een bezoeker heeft nog geen duidelijk plan voor de rest van de dag. Hij wil buiten in de zon liggen en gezellig met andere mensen praten. Er zijn ook activiteiten waarbij de deelnemers broodjes en pizza maken en marshmallows roosteren."
});

VIDEO_LESSONS.push({
  "id": "bol-of-bbl",
  "published": true,
  "level": "A2",
  "topic": "work",
  "grammar": [
    "present"
  ],
  "start": 0,
  "end": 65,
  "youtube": "flk5KbqhsqM",
  "title": "BOL of BBL – Welke opleiding past bij jou?",
  "description": {
    "nl": "40–60 minuten oefenen · Leren en werken in het mbo.",
    "ru": "40–60 минут практики · Учёба и работа в MBO.",
    "uk": "40–60 хвилин практики · Навчання та робота в MBO.",
    "en": "40–60 minutes of practice · Studying and working in MBO."
  },
  "publisher": "Curio",
  "sourceUrl": "https://youtu.be/flk5KbqhsqM",
  "background": {
    "nl": "Bekijk de video twee keer. De genoemde uren en indeling zijn voorbeelden van Curio; controleer de voorwaarden bij je eigen opleiding.",
    "ru": "Посмотри видео дважды. Часы и график в ролике относятся к описанию Curio; уточняй условия своей программы.",
    "uk": "Переглянь відео двічі. Години та графік наведені Curio; уточнюй умови своєї програми.",
    "en": "Watch twice. The hours and schedule are Curio's examples; check your own programme requirements."
  },
  "warmup": [
    "Welke opleiding volg je of wil je volgen?",
    "Leer je liever op school of op het werk?",
    "Heb je ooit stage gelopen?",
    "Welke beroepen vind je interessant?",
    "Wat is voor jou belangrijk bij een opleiding?"
  ],
  "vocabulary": [
    {
      "term": "kiezen uit",
      "meanings": {
        "nl": "een keuze maken tussen mogelijkheden",
        "ru": "выбирать из",
        "uk": "вибирати з",
        "en": "choose from"
      },
      "example": "Je kunt kiezen uit drie opleidingen."
    },
    {
      "term": "kiezen voor",
      "meanings": {
        "nl": "besluiten iets te doen",
        "ru": "выбирать в пользу",
        "uk": "обирати",
        "en": "opt for"
      },
      "example": "Ik kies voor een praktische opleiding."
    },
    {
      "term": "de opleiding",
      "meanings": {
        "nl": "onderwijs voor een beroep of diploma",
        "ru": "обучение, программа",
        "uk": "навчання, програма",
        "en": "study programme"
      },
      "example": "Welke opleiding volg je?"
    },
    {
      "term": "vooral",
      "meanings": {
        "nl": "meer dan andere dingen",
        "ru": "главным образом",
        "uk": "переважно",
        "en": "mainly"
      },
      "example": "Ik werk vooral in de ochtend."
    },
    {
      "term": "aan het werk zijn",
      "meanings": {
        "nl": "bezig zijn met werken",
        "ru": "быть за работой",
        "uk": "бути на роботі",
        "en": "be working"
      },
      "example": "Mijn broer is aan het werk."
    },
    {
      "term": "staan voor",
      "meanings": {
        "nl": "de betekenis zijn van",
        "ru": "означать",
        "uk": "означати",
        "en": "stand for"
      },
      "example": "Waar staat mbo voor?"
    },
    {
      "term": "daarnaast",
      "meanings": {
        "nl": "ook, bovendien",
        "ru": "кроме того",
        "uk": "крім того",
        "en": "in addition"
      },
      "example": "Ik studeer en daarnaast werk ik."
    },
    {
      "term": "stage lopen",
      "meanings": {
        "nl": "praktijkervaring opdoen",
        "ru": "проходить практику",
        "uk": "проходити практику",
        "en": "do an internship"
      },
      "example": "Ik loop stage in een winkel."
    },
    {
      "term": "het onderdeel",
      "meanings": {
        "nl": "een deel van iets",
        "ru": "составная часть",
        "uk": "складова частина",
        "en": "component"
      },
      "example": "Stage is een onderdeel van de opleiding."
    },
    {
      "term": "ongeveer",
      "meanings": {
        "nl": "niet precies",
        "ru": "примерно",
        "uk": "приблизно",
        "en": "approximately"
      },
      "example": "De les duurt ongeveer een uur."
    },
    {
      "term": "een derde",
      "meanings": {
        "nl": "een van drie gelijke delen",
        "ru": "одна треть",
        "uk": "одна третина",
        "en": "one third"
      },
      "example": "Een derde van de groep werkt."
    },
    {
      "term": "bezig zijn met",
      "meanings": {
        "nl": "iets aan het doen zijn",
        "ru": "заниматься чем-либо",
        "uk": "займатися чимось",
        "en": "be busy with"
      },
      "example": "Ik ben bezig met mijn huiswerk."
    },
    {
      "term": "op zoek gaan naar",
      "meanings": {
        "nl": "beginnen te zoeken",
        "ru": "отправляться на поиски",
        "uk": "починати шукати",
        "en": "look for"
      },
      "example": "Ik ga op zoek naar een stageplek."
    },
    {
      "term": "passen bij",
      "meanings": {
        "nl": "geschikt zijn voor",
        "ru": "подходить кому-либо",
        "uk": "підходити комусь",
        "en": "suit"
      },
      "example": "Deze opleiding past bij mij."
    },
    {
      "term": "minimaal",
      "meanings": {
        "nl": "ten minste",
        "ru": "минимум",
        "uk": "щонайменше",
        "en": "at least"
      },
      "example": "Ik werk minimaal tien uur."
    },
    {
      "term": "overig",
      "meanings": {
        "nl": "wat er nog over is",
        "ru": "оставшийся",
        "uk": "решта",
        "en": "remaining"
      },
      "example": "De overige tijd besteed ik aan school."
    },
    {
      "term": "de theorie",
      "meanings": {
        "nl": "kennis die je leert",
        "ru": "теория",
        "uk": "теорія",
        "en": "theory"
      },
      "example": "Op school leer ik de theorie."
    },
    {
      "term": "de doener",
      "meanings": {
        "nl": "iemand die graag praktisch bezig is",
        "ru": "человек дела, практик",
        "uk": "людина дії, практик",
        "en": "hands-on person"
      },
      "example": "Mijn zus is een echte doener."
    },
    {
      "term": "aan de slag gaan",
      "meanings": {
        "nl": "beginnen met werken",
        "ru": "приступать к делу",
        "uk": "братися до роботи",
        "en": "get started"
      },
      "example": "Morgen gaan we aan de slag."
    },
    {
      "term": "zowel … als",
      "meanings": {
        "nl": "allebei",
        "ru": "как … так и",
        "uk": "як … так і",
        "en": "both … and"
      },
      "example": "Ik vind zowel theorie als praktijk belangrijk."
    }
  ],
  "questions": [
    {
      "type": "choice",
      "prompt": "0:00–0:08 · Welke twee leerwegen noemt de spreker?",
      "options": [
        "HAVO en VWO",
        "BOL en BBL",
        "HBO en WO"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Het gaat om BOL en BBL.",
        "ru": "Речь о BOL и BBL.",
        "uk": "Йдеться про BOL і BBL.",
        "en": "The video discusses BOL and BBL."
      }
    },
    {
      "type": "choice",
      "prompt": "0:00–0:08 · Waar ben je bij BOL vooral?",
      "options": [
        "Op school",
        "Op het werk",
        "Thuis"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Bij BOL staat school centraal.",
        "ru": "При BOL основное время занимает школа.",
        "uk": "При BOL основний час займає школа.",
        "en": "BOL mainly involves school."
      }
    },
    {
      "type": "choice",
      "prompt": "0:08–0:17 · Wat betekent BOL?",
      "options": [
        "Beroepsbegeleidende leerweg",
        "Basisopleiding leren",
        "Beroepsopleidende leerweg"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Dit is de volledige naam van BOL.",
        "ru": "Это полное название BOL.",
        "uk": "Це повна назва BOL.",
        "en": "This is the full name of BOL."
      }
    },
    {
      "type": "choice",
      "prompt": "0:17–0:28 · Wat doe je naast school?",
      "options": [
        "Stage lopen",
        "Een examen maken",
        "Vakantie vieren"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Stage hoort bij de opleiding.",
        "ru": "Практика является частью обучения.",
        "uk": "Практика є частиною навчання.",
        "en": "An internship is part of the programme."
      }
    },
    {
      "type": "choice",
      "prompt": "0:21–0:28 · Waar staat BPV voor?",
      "options": [
        "Beroepspraktijkvorming",
        "Beroepsvoorbereiding",
        "Basispraktijkvak"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "BPV betekent beroepspraktijkvorming.",
        "ru": "BPV означает профессиональную практическую подготовку.",
        "uk": "BPV означає професійну практичну підготовку.",
        "en": "BPV means vocational practical training."
      }
    },
    {
      "type": "choice",
      "prompt": "0:28–0:40 · Welk deel van de tijd noemt de spreker voor stage bij BOL?",
      "options": [
        "De helft",
        "Ongeveer een derde",
        "Een kwart"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "De spreker noemt ongeveer een derde.",
        "ru": "В видео говорится примерно об одной трети.",
        "uk": "У відео йдеться приблизно про одну третину.",
        "en": "The speaker mentions about one third."
      }
    },
    {
      "type": "choice",
      "prompt": "0:28–0:40 · Wie zoekt volgens het filmpje een bedrijf bij BBL?",
      "options": [
        "De docent",
        "De gemeente",
        "De student zelf"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Je zoekt zelf een passend bedrijf.",
        "ru": "Ты самостоятельно ищешь подходящую компанию.",
        "uk": "Ти самостійно шукаєш відповідну компанію.",
        "en": "You look for a suitable company yourself."
      }
    },
    {
      "type": "choice",
      "prompt": "0:40–0:51 · Hoeveel uur werk je volgens Curio minimaal per week bij BBL?",
      "options": [
        "20 uur",
        "10 uur",
        "40 uur"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Curio noemt minimaal twintig uur; dit is geen algemene regel voor alle opleidingen.",
        "ru": "Curio называет минимум 20 часов; это не универсальное правило.",
        "uk": "Curio називає мінімум 20 годин; це не універсальне правило.",
        "en": "Curio mentions at least 20 hours; this is not a universal rule."
      }
    },
    {
      "type": "choice",
      "prompt": "0:40–0:51 · Waarvoor ga je bij BBL naar school?",
      "options": [
        "Voor sport",
        "Voor de theorie",
        "Voor vakantie"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Op school leer je de theorie.",
        "ru": "В школе изучают теорию.",
        "uk": "У школі вивчають теорію.",
        "en": "At school you learn theory."
      }
    },
    {
      "type": "choice",
      "prompt": "0:51–0:59 · Kun je beide leerwegen op verschillende niveaus volgen?",
      "options": [
        "Nee",
        "Alleen BOL",
        "Ja"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "De spreker zegt dat beide mogelijk zijn op verschillende niveaus.",
        "ru": "Оба пути доступны на разных уровнях.",
        "uk": "Обидва шляхи доступні на різних рівнях.",
        "en": "Both routes are available at different levels."
      }
    }
  ],
  "review": [
    {
      "type": "choice",
      "prompt": "Je kunt … drie cursussen.",
      "options": [
        "kiezen uit",
        "kiezen voor",
        "passen bij"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "een keuze maken tussen mogelijkheden",
        "ru": "выбирать из",
        "uk": "вибирати з",
        "en": "choose from"
      }
    },
    {
      "type": "choice",
      "prompt": "Ik … een opleiding in de zorg.",
      "options": [
        "sta voor",
        "kies voor",
        "zoek uit"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "besluiten iets te doen",
        "ru": "выбирать в пользу",
        "uk": "обирати",
        "en": "opt for"
      }
    },
    {
      "type": "choice",
      "prompt": "Ik volg een … tot kapper.",
      "options": [
        "theorie",
        "onderdeel",
        "opleiding"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "onderwijs voor een beroep of diploma",
        "ru": "обучение, программа",
        "uk": "навчання, програма",
        "en": "study programme"
      }
    },
    {
      "type": "choice",
      "prompt": "Ik werk … in het weekend.",
      "options": [
        "vooral",
        "minimaal",
        "overig"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "meer dan andere dingen",
        "ru": "главным образом",
        "uk": "переважно",
        "en": "mainly"
      }
    },
    {
      "type": "choice",
      "prompt": "Mijn collega is … .",
      "options": [
        "aan de theorie",
        "aan het werk",
        "op de werk"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "bezig zijn met werken",
        "ru": "быть за работой",
        "uk": "бути на роботі",
        "en": "be working"
      }
    },
    {
      "type": "choice",
      "prompt": "Waar … de letters BBL … ?",
      "options": [
        "staan / voor",
        "passen / bij",
        "gaan / naar"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "de betekenis zijn van",
        "ru": "означать",
        "uk": "означати",
        "en": "stand for"
      }
    },
    {
      "type": "choice",
      "prompt": "Ik ga naar school. … werk ik in een winkel.",
      "options": [
        "Ongeveer",
        "Minimaal",
        "Daarnaast"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "ook, bovendien",
        "ru": "кроме того",
        "uk": "крім того",
        "en": "in addition"
      }
    },
    {
      "type": "choice",
      "prompt": "Ik wil in een ziekenhuis … .",
      "options": [
        "stage lopen",
        "theorie staan",
        "stage gaan"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "praktijkervaring opdoen",
        "ru": "проходить практику",
        "uk": "проходити практику",
        "en": "do an internship"
      }
    },
    {
      "type": "choice",
      "prompt": "Een examen is een … van de opleiding.",
      "options": [
        "doener",
        "onderdeel",
        "derde"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "een deel van iets",
        "ru": "составная часть",
        "uk": "складова частина",
        "en": "component"
      }
    },
    {
      "type": "input",
      "prompt": "De reis duurt … een uur.",
      "answers": [
        "ongeveer"
      ],
      "explanation": {
        "nl": "niet precies",
        "ru": "примерно",
        "uk": "приблизно",
        "en": "approximately"
      }
    },
    {
      "type": "input",
      "prompt": "Een van drie gelijke delen is … .",
      "answers": [
        "een derde"
      ],
      "explanation": {
        "nl": "een van drie gelijke delen",
        "ru": "одна треть",
        "uk": "одна третина",
        "en": "one third"
      }
    },
    {
      "type": "input",
      "prompt": "Ik ben bezig … mijn huiswerk.",
      "answers": [
        "met"
      ],
      "explanation": {
        "nl": "iets aan het doen zijn",
        "ru": "заниматься чем-либо",
        "uk": "займатися чимось",
        "en": "be busy with"
      }
    },
    {
      "type": "choice",
      "prompt": "Ik ga … een nieuwe baan.",
      "options": [
        "aan het werk",
        "op zoek naar",
        "aan de slag"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "beginnen te zoeken",
        "ru": "отправляться на поиски",
        "uk": "починати шукати",
        "en": "look for"
      }
    },
    {
      "type": "input",
      "prompt": "Deze baan past goed … mij.",
      "answers": [
        "bij"
      ],
      "explanation": {
        "nl": "geschikt zijn voor",
        "ru": "подходить кому-либо",
        "uk": "підходити комусь",
        "en": "suit"
      }
    },
    {
      "type": "choice",
      "prompt": "Je moet ten minste tien uur werken. Dat is … tien uur.",
      "options": [
        "minimaal",
        "ongeveer",
        "vooral"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "ten minste",
        "ru": "минимум",
        "uk": "щонайменше",
        "en": "at least"
      }
    },
    {
      "type": "input",
      "prompt": "De … tijd gebruik ik om te leren.",
      "answers": [
        "overige"
      ],
      "explanation": {
        "nl": "wat er nog over is",
        "ru": "оставшийся",
        "uk": "решта",
        "en": "remaining"
      }
    },
    {
      "type": "input",
      "prompt": "Op school leer ik de … .",
      "answers": [
        "theorie"
      ],
      "explanation": {
        "nl": "kennis die je leert",
        "ru": "теория",
        "uk": "теорія",
        "en": "theory"
      }
    },
    {
      "type": "choice",
      "prompt": "Hij werkt graag met zijn handen. Hij is een echte … .",
      "options": [
        "opleiding",
        "doener",
        "theorie"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "iemand die graag praktisch bezig is",
        "ru": "человек дела, практик",
        "uk": "людина дії, практик",
        "en": "hands-on person"
      }
    },
    {
      "type": "input",
      "prompt": "We beginnen nu. We gaan aan de … .",
      "answers": [
        "slag"
      ],
      "explanation": {
        "nl": "beginnen met werken",
        "ru": "приступать к делу",
        "uk": "братися до роботи",
        "en": "get started"
      }
    },
    {
      "type": "input",
      "prompt": "Ik spreek zowel Nederlands … Engels.",
      "answers": [
        "als"
      ],
      "explanation": {
        "nl": "allebei",
        "ru": "как … так и",
        "uk": "як … так і",
        "en": "both … and"
      }
    }
  ],
  "grammarExercises": [
    {
      "type": "choice",
      "prompt": "Ik kies … een BBL-opleiding.",
      "options": [
        "uit",
        "voor",
        "bij"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "besluiten iets te doen",
        "ru": "выбирать в пользу",
        "uk": "обирати",
        "en": "opt for"
      }
    },
    {
      "type": "choice",
      "prompt": "Je kunt kiezen … vier mogelijkheden.",
      "options": [
        "uit",
        "met",
        "voor"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "een keuze maken tussen mogelijkheden",
        "ru": "выбирать из",
        "uk": "вибирати з",
        "en": "choose from"
      }
    },
    {
      "type": "choice",
      "prompt": "Morgen ga ik … .",
      "options": [
        "stage gelopen",
        "loop stage",
        "stage lopen"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "praktijkervaring opdoen",
        "ru": "проходить практику",
        "uk": "проходити практику",
        "en": "do an internship"
      }
    },
    {
      "type": "choice",
      "prompt": "Ik ben bezig … een opdracht.",
      "options": [
        "naar",
        "met",
        "voor"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "iets aan het doen zijn",
        "ru": "заниматься чем-либо",
        "uk": "займатися чимось",
        "en": "be busy with"
      }
    },
    {
      "type": "choice",
      "prompt": "Deze opleiding past … mij.",
      "options": [
        "bij",
        "aan",
        "op"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "geschikt zijn voor",
        "ru": "подходить кому-либо",
        "uk": "підходити комусь",
        "en": "suit"
      }
    },
    {
      "type": "choice",
      "prompt": "Daarnaast … ik twee dagen per week.",
      "options": [
        "ik werk",
        "werken",
        "werk"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Na daarnaast op de eerste plaats komt de persoonsvorm.",
        "ru": "После daarnaast в начале предложения следует глагол.",
        "uk": "Після daarnaast на початку речення йде дієслово.",
        "en": "After daarnaast in first position, the finite verb comes next."
      }
    },
    {
      "type": "input",
      "prompt": "Ik wil morgen aan de slag … .",
      "answers": [
        "gaan"
      ],
      "explanation": {
        "nl": "beginnen met werken",
        "ru": "приступать к делу",
        "uk": "братися до роботи",
        "en": "get started"
      }
    },
    {
      "type": "input",
      "prompt": "Ik ga op zoek … een bedrijf.",
      "answers": [
        "naar"
      ],
      "explanation": {
        "nl": "beginnen te zoeken",
        "ru": "отправляться на поиски",
        "uk": "починати шукати",
        "en": "look for"
      }
    },
    {
      "type": "input",
      "prompt": "Zowel mijn broer … mijn zus studeert.",
      "answers": [
        "als"
      ],
      "explanation": {
        "nl": "allebei",
        "ru": "как … так и",
        "uk": "як … так і",
        "en": "both … and"
      }
    },
    {
      "type": "input",
      "prompt": "Ik kan morgen naar school … .",
      "answers": [
        "gaan"
      ],
      "explanation": {
        "nl": "Na kunnen gebruik je een infinitief.",
        "ru": "После kunnen используется инфинитив.",
        "uk": "Після kunnen вживається інфінітив.",
        "en": "Use an infinitive after kunnen."
      }
    }
  ],
  "sentences": [
    {
      "type": "model",
      "prompt": "ik / kiezen voor / BBL",
      "answers": [
        "Ik kies voor BBL."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "daarnaast / ik / werken / in een winkel",
      "answers": [
        "Daarnaast werk ik in een winkel."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "ik / op zoek gaan / naar een stageplek",
      "answers": [
        "Ik ga op zoek naar een stageplek."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "deze opleiding / passen bij / mij",
      "answers": [
        "Deze opleiding past bij mij."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "morgen / wij / aan de slag gaan",
      "answers": [
        "Morgen gaan wij aan de slag."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Schrijf twee zinnen over jouw ideale opleiding.",
      "answers": [
        "Ik wil een opleiding in de zorg volgen. Ik wil ook stage lopen."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Schrijf een kort bericht aan een bedrijf waarin je vraagt naar een stageplek.",
      "answers": [
        "Beste meneer/mevrouw, ik volg een mbo-opleiding. Heeft u een stageplek voor mij?"
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    }
  ],
  "repeat": [],
  "discussion": [
    "Leg in je eigen woorden het verschil tussen BOL en BBL uit.",
    "Welke leerweg past bij jou? Waarom?",
    "Hoe zou je een stagebedrijf zoeken?",
    "Wat vind je moeilijk aan werken en leren tegelijk?",
    "Speel een gesprek: jij zoekt een stageplek en je partner werkt bij een bedrijf.",
    "Je vriend wil kapper worden. Welke vragen moet hij aan de school stellen?",
    "Maak een weekplanning voor een student die werkt en leert.",
    "Vertel in vijf zinnen wat je uit de video hebt geleerd."
  ],
  "transcriptAllowed": false,
  "transcriptSummary": "0:00–0:17 — Bij een mbo-opleiding kun je kiezen uit twee leerwegen: BOL en BBL. Bij BOL ben je vooral op school. Bij BBL breng je juist veel tijd door op je werkplek. BOL is de afkorting van beroepsopleidende leerweg.\n\n0:17–0:28 — Als je voor BOL kiest, volg je lessen op school en loop je daarnaast stage. Tijdens de stage doe je praktijkervaring op. Dit onderdeel heet BPV, wat staat voor beroepspraktijkvorming.\n\n0:28–0:40 — Volgens de uitleg in deze video besteed je bij BOL ongeveer een derde van je tijd aan stage. Kies je voor BBL, dan ga je zelf op zoek naar een bedrijf dat bij jouw opleiding past.\n\n0:40–0:51 — Bij BBL combineer je werken met leren. In het voorbeeld van Curio werk je minimaal twintig uur per week bij een bedrijf. Daarnaast ga je naar school om de theorie te leren. Het aantal uren in deze video is een voorbeeld van Curio; de voorwaarden kunnen per opleiding verschillen.\n\n0:51–1:05 — Zowel BOL als BBL kun je op verschillende mbo-niveaus volgen. Denk bij het kiezen na over de manier waarop jij graag leert: vooral op school of vooral in de praktijk. Zo kun je bepalen welke leerweg het beste bij jou past."
});

VIDEO_LESSONS.push({
  "id": "drukke-werkdag-juf",
  "published": true,
  "level": "A2",
  "topic": "education",
  "grammar": [
    "present",
    "order",
    "separable",
    "other"
  ],
  "start": 0,
  "end": 165,
  "youtube": "CgcygoPdG5Q",
  "title": "Een drukke werkdag van een juf",
  "description": {
    "nl": "40–60 minuten oefenen · School en dagelijkse werkzaamheden.",
    "ru": "40–60 минут практики · Школа и рабочие обязанности.",
    "uk": "40–60 хвилин практики · Школа та робочі обов’язки.",
    "en": "40–60 minutes of practice · School and daily duties."
  },
  "publisher": "NOS Jeugdjournaal",
  "sourceUrl": "https://youtu.be/CgcygoPdG5Q",
  "background": {
    "nl": "Bekijk de reportage eerst helemaal. Kijk daarna opnieuw naar de fragmenten bij de vragen. Let op het verschil tussen de videotijd en de kloktijd op school.",
    "ru": "Сначала посмотри репортаж целиком. Затем пересмотри фрагменты к вопросам. Не путай время видео и время на школьных часах.",
    "uk": "Спочатку переглянь репортаж повністю. Потім переглянь фрагменти до запитань. Не плутай час відео та час на шкільному годиннику.",
    "en": "Watch the report first, then revisit the sections. Distinguish video timestamps from school clock times."
  },
  "warmup": [
    "Hoe laat begint jouw werkdag?",
    "Wat doet een leerkracht volgens jou?",
    "Welke vakken vond je leuk op school?",
    "Heb je genoeg tijd voor pauzes?",
    "Zou je op een basisschool willen werken?"
  ],
  "vocabulary": [
    {
      "term": "de planning",
      "meanings": {
        "nl": "een overzicht van wat je gaat doen",
        "ru": "план, расписание",
        "uk": "план, розклад",
        "en": "schedule"
      },
      "example": "Ik kijk naar mijn planning."
    },
    {
      "term": "voorbereiden",
      "meanings": {
        "nl": "vooraf klaar maken",
        "ru": "подготавливать",
        "uk": "готувати",
        "en": "prepare"
      },
      "example": "Ik bereid mijn lessen voor."
    },
    {
      "term": "in orde maken",
      "meanings": {
        "nl": "alles klaarzetten",
        "ru": "приводить в порядок",
        "uk": "приводити до ладу",
        "en": "get ready"
      },
      "example": "We maken het lokaal in orde."
    },
    {
      "term": "het lesmateriaal",
      "meanings": {
        "nl": "materiaal voor de les",
        "ru": "учебные материалы",
        "uk": "навчальні матеріали",
        "en": "teaching materials"
      },
      "example": "De docent kopieert het lesmateriaal."
    },
    {
      "term": "overleg hebben met",
      "meanings": {
        "nl": "samen iets bespreken",
        "ru": "совещаться с",
        "uk": "радитися з",
        "en": "consult with"
      },
      "example": "Ik heb overleg met mijn collega."
    },
    {
      "term": "de leerkracht",
      "meanings": {
        "nl": "iemand die lesgeeft",
        "ru": "учитель",
        "uk": "учитель",
        "en": "teacher"
      },
      "example": "Zij werkt als leerkracht."
    },
    {
      "term": "het kringgesprek",
      "meanings": {
        "nl": "een gesprek in een kring",
        "ru": "беседа в кругу",
        "uk": "розмова в колі",
        "en": "circle discussion"
      },
      "example": "De klas begint met een kringgesprek."
    },
    {
      "term": "de pleinwacht",
      "meanings": {
        "nl": "iemand die toezicht houdt op het schoolplein",
        "ru": "дежурный на школьном дворе",
        "uk": "черговий на шкільному подвір’ї",
        "en": "playground supervisor"
      },
      "example": "Vandaag ben ik pleinwacht."
    },
    {
      "term": "rekening houden met",
      "meanings": {
        "nl": "iets meenemen bij een beslissing",
        "ru": "учитывать",
        "uk": "враховувати",
        "en": "take into account"
      },
      "example": "Houd rekening met de kinderen."
    },
    {
      "term": "de uitleg",
      "meanings": {
        "nl": "informatie die iets duidelijk maakt",
        "ru": "объяснение",
        "uk": "пояснення",
        "en": "explanation"
      },
      "example": "Ik begrijp de uitleg."
    },
    {
      "term": "nodig hebben",
      "meanings": {
        "nl": "iets moeten hebben",
        "ru": "нуждаться в",
        "uk": "потребувати",
        "en": "need"
      },
      "example": "Ik heb extra tijd nodig."
    },
    {
      "term": "op verschillende manieren",
      "meanings": {
        "nl": "niet steeds op dezelfde manier",
        "ru": "разными способами",
        "uk": "різними способами",
        "en": "in different ways"
      },
      "example": "Je kunt dit op verschillende manieren doen."
    },
    {
      "term": "bespreken",
      "meanings": {
        "nl": "samen over iets praten",
        "ru": "обсуждать",
        "uk": "обговорювати",
        "en": "discuss"
      },
      "example": "We bespreken de resultaten."
    },
    {
      "term": "te horen krijgen",
      "meanings": {
        "nl": "informatie ontvangen",
        "ru": "узнать, услышать новость",
        "uk": "дізнатися, почути новину",
        "en": "be told"
      },
      "example": "Ik krijg morgen te horen of ik mag beginnen."
    },
    {
      "term": "lesgeven",
      "meanings": {
        "nl": "onderwijs geven",
        "ru": "преподавать",
        "uk": "викладати",
        "en": "teach"
      },
      "example": "Zij geeft les op een basisschool."
    },
    {
      "term": "repeteren",
      "meanings": {
        "nl": "oefenen voor een optreden",
        "ru": "репетировать",
        "uk": "репетирувати",
        "en": "rehearse"
      },
      "example": "De kinderen repeteren voor een musical."
    },
    {
      "term": "nakijken",
      "meanings": {
        "nl": "controleren op fouten",
        "ru": "проверять",
        "uk": "перевіряти",
        "en": "check, mark"
      },
      "example": "Ik kijk de toetsen na."
    },
    {
      "term": "de toets",
      "meanings": {
        "nl": "een opdracht om kennis te meten",
        "ru": "контрольная работа",
        "uk": "контрольна робота",
        "en": "test"
      },
      "example": "Morgen hebben we een toets."
    },
    {
      "term": "bezig zijn met",
      "meanings": {
        "nl": "iets aan het doen zijn",
        "ru": "заниматься чем-либо",
        "uk": "займатися чимось",
        "en": "be busy with"
      },
      "example": "Ik ben bezig met mijn werk."
    },
    {
      "term": "het gevoel hebben dat",
      "meanings": {
        "nl": "de indruk hebben dat",
        "ru": "иметь ощущение, что",
        "uk": "мати відчуття, що",
        "en": "feel that"
      },
      "example": "Ik heb het gevoel dat ik tijd tekortkom."
    }
  ],
  "questions": [
    {
      "type": "choice",
      "prompt": "0:00–0:14 · Hoe laat is de juf al op school?",
      "options": [
        "8:30",
        "7:45",
        "10:15"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Ze is er om kwart voor acht.",
        "ru": "Она приходит в 7:45.",
        "uk": "Вона приходить о 7:45.",
        "en": "She is there at 7:45."
      }
    },
    {
      "type": "choice",
      "prompt": "0:07–0:24 · Wat doet ze vóór de lessen?",
      "options": [
        "Ze gaat sporten",
        "Ze gaat naar huis",
        "Ze bereidt de klas voor en overlegt"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Ze maakt alles klaar en praat met collega's.",
        "ru": "Она готовит класс и совещается с коллегами.",
        "uk": "Вона готує клас і радиться з колегами.",
        "en": "She prepares the classroom and consults colleagues."
      }
    },
    {
      "type": "choice",
      "prompt": "0:31–0:39 · Waarmee begint de klas?",
      "options": [
        "Een kringgesprek",
        "Een toets",
        "Gym"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "De dag begint met een gesprek in de kring.",
        "ru": "День начинается с беседы в кругу.",
        "uk": "День починається з розмови в колі.",
        "en": "The day begins with a circle discussion."
      }
    },
    {
      "type": "choice",
      "prompt": "0:39–0:54 · Waarom heeft de juf geen echte ochtendpauze?",
      "options": [
        "Ze moet boodschappen doen",
        "Ze houdt toezicht op het plein",
        "Ze gaat naar een andere school"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Ze werkt als pleinwacht.",
        "ru": "Она дежурит на школьном дворе.",
        "uk": "Вона чергує на шкільному подвір'ї.",
        "en": "She supervises the playground."
      }
    },
    {
      "type": "choice",
      "prompt": "1:03–1:18 · Waarom bereidt ze rekenen op drie manieren voor?",
      "options": [
        "De leerlingen hebben verschillende uitleg nodig",
        "Ze heeft drie lokalen",
        "Ze gebruikt drie boeken"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Niet alle leerlingen hebben dezelfde hulp nodig.",
        "ru": "Ученикам нужна разная помощь.",
        "uk": "Учням потрібна різна допомога.",
        "en": "Pupils need different kinds of support."
      }
    },
    {
      "type": "choice",
      "prompt": "1:26–1:42 · Wat bespreken de juffen tijdens de lunch?",
      "options": [
        "Hun vakantie",
        "Het weer",
        "Hoe de lessen gingen"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Ze praten over hun lessen.",
        "ru": "Они обсуждают прошедшие уроки.",
        "uk": "Вони обговорюють проведені уроки.",
        "en": "They discuss how lessons went."
      }
    },
    {
      "type": "choice",
      "prompt": "1:42–1:57 · Wat verandert er bij gym?",
      "options": [
        "De les gaat niet door",
        "Ze krijgt een extra grote groep",
        "De kinderen gaan naar huis"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Ze moet ook andere leerlingen lesgeven.",
        "ru": "Ей нужно провести урок и для других учеников.",
        "uk": "Їй потрібно провести урок і для інших учнів.",
        "en": "She also has to teach other pupils."
      }
    },
    {
      "type": "choice",
      "prompt": "1:57–2:05 · Waarvoor oefenen de kinderen?",
      "options": [
        "Een eindmusical",
        "Een voetbalwedstrijd",
        "Een dictee"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Ze oefenen voor een optreden.",
        "ru": "Они репетируют выступление.",
        "uk": "Вони репетирують виступ.",
        "en": "They rehearse for a performance."
      }
    },
    {
      "type": "choice",
      "prompt": "2:05–2:20 · Wat doet de juf na schooltijd?",
      "options": [
        "Ze gaat meteen naar huis",
        "Ze begint met gym",
        "Ze kijkt werk na en belt een ouder"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Haar werk gaat na de lessen verder.",
        "ru": "Её работа продолжается после уроков.",
        "uk": "Її робота триває після уроків.",
        "en": "Her work continues after classes."
      }
    },
    {
      "type": "choice",
      "prompt": "2:20–2:45 · Hoe lang was ze die dag op school?",
      "options": [
        "Minder dan zes uur",
        "Meer dan tien uur",
        "Precies acht uur"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "De reportage noemt meer dan tien uur.",
        "ru": "В репортаже говорится о более чем десяти часах.",
        "uk": "У репортажі йдеться про понад десять годин.",
        "en": "The report mentions more than ten hours."
      }
    }
  ],
  "review": [
    {
      "type": "choice",
      "prompt": "Ik kijk naar mijn … voor morgen.",
      "options": [
        "uitleg",
        "planning",
        "toets"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "een overzicht van wat je gaat doen",
        "ru": "план, расписание",
        "uk": "план, розклад",
        "en": "schedule"
      }
    },
    {
      "type": "choice",
      "prompt": "Ik moet de les … .",
      "options": [
        "voorbereiden",
        "repeteren",
        "bespreken"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "vooraf klaar maken",
        "ru": "подготавливать",
        "uk": "готувати",
        "en": "prepare"
      }
    },
    {
      "type": "input",
      "prompt": "We maken het lokaal in … .",
      "answers": [
        "orde"
      ],
      "explanation": {
        "nl": "alles klaarzetten",
        "ru": "приводить в порядок",
        "uk": "приводити до ладу",
        "en": "get ready"
      }
    },
    {
      "type": "choice",
      "prompt": "De docent kopieert het … .",
      "options": [
        "kringgesprek",
        "schoolplein",
        "lesmateriaal"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "materiaal voor de les",
        "ru": "учебные материалы",
        "uk": "навчальні матеріали",
        "en": "teaching materials"
      }
    },
    {
      "type": "choice",
      "prompt": "Ik heb … met mijn collega.",
      "options": [
        "overleg",
        "uitleg",
        "toets"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "samen iets bespreken",
        "ru": "совещаться с",
        "uk": "радитися з",
        "en": "consult with"
      }
    },
    {
      "type": "choice",
      "prompt": "Een juf is een … .",
      "options": [
        "leerling",
        "leerkracht",
        "ouder"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "iemand die lesgeeft",
        "ru": "учитель",
        "uk": "учитель",
        "en": "teacher"
      }
    },
    {
      "type": "choice",
      "prompt": "De kinderen zitten in een kring voor een … .",
      "options": [
        "toets",
        "planning",
        "kringgesprek"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "een gesprek in een kring",
        "ru": "беседа в кругу",
        "uk": "розмова в колі",
        "en": "circle discussion"
      }
    },
    {
      "type": "choice",
      "prompt": "Wie houdt toezicht op het schoolplein?",
      "options": [
        "De pleinwacht",
        "De leerling",
        "De ouder"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "iemand die toezicht houdt op het schoolplein",
        "ru": "дежурный на школьном дворе",
        "uk": "черговий на шкільному подвір’ї",
        "en": "playground supervisor"
      }
    },
    {
      "type": "input",
      "prompt": "Je moet rekening houden … de kinderen.",
      "answers": [
        "met"
      ],
      "explanation": {
        "nl": "iets meenemen bij een beslissing",
        "ru": "учитывать",
        "uk": "враховувати",
        "en": "take into account"
      }
    },
    {
      "type": "choice",
      "prompt": "Kun je mij meer … geven? Ik begrijp het niet.",
      "options": [
        "planning",
        "uitleg",
        "overleg"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "informatie die iets duidelijk maakt",
        "ru": "объяснение",
        "uk": "пояснення",
        "en": "explanation"
      }
    },
    {
      "type": "input",
      "prompt": "Ik heb hulp … .",
      "answers": [
        "nodig"
      ],
      "explanation": {
        "nl": "iets moeten hebben",
        "ru": "нуждаться в",
        "uk": "потребувати",
        "en": "need"
      }
    },
    {
      "type": "input",
      "prompt": "Je kunt dit op verschillende … doen.",
      "answers": [
        "manieren"
      ],
      "explanation": {
        "nl": "niet steeds op dezelfde manier",
        "ru": "разными способами",
        "uk": "різними способами",
        "en": "in different ways"
      }
    },
    {
      "type": "choice",
      "prompt": "We gaan de resultaten samen … .",
      "options": [
        "nakijken",
        "bespreken",
        "lesgeven"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "samen over iets praten",
        "ru": "обсуждать",
        "uk": "обговорювати",
        "en": "discuss"
      }
    },
    {
      "type": "input",
      "prompt": "Morgen krijg ik te … of ik geslaagd ben.",
      "answers": [
        "horen"
      ],
      "explanation": {
        "nl": "informatie ontvangen",
        "ru": "узнать, услышать новость",
        "uk": "дізнатися, почути новину",
        "en": "be told"
      }
    },
    {
      "type": "input",
      "prompt": "Zij geeft … op een basisschool.",
      "answers": [
        "les"
      ],
      "explanation": {
        "nl": "onderwijs geven",
        "ru": "преподавать",
        "uk": "викладати",
        "en": "teach"
      }
    },
    {
      "type": "choice",
      "prompt": "De klas gaat voor de musical … .",
      "options": [
        "lesgeven",
        "voorbereiden",
        "repeteren"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "oefenen voor een optreden",
        "ru": "репетировать",
        "uk": "репетирувати",
        "en": "rehearse"
      }
    },
    {
      "type": "choice",
      "prompt": "De docent moet de toetsen … .",
      "options": [
        "nakijken",
        "lesgeven",
        "nodig hebben"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "controleren op fouten",
        "ru": "проверять",
        "uk": "перевіряти",
        "en": "check, mark"
      }
    },
    {
      "type": "choice",
      "prompt": "Morgen maken we een … om onze kennis te testen.",
      "options": [
        "planning",
        "toets",
        "uitleg"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "een opdracht om kennis te meten",
        "ru": "контрольная работа",
        "uk": "контрольна робота",
        "en": "test"
      }
    },
    {
      "type": "input",
      "prompt": "Ik ben bezig … mijn huiswerk.",
      "answers": [
        "met"
      ],
      "explanation": {
        "nl": "iets aan het doen zijn",
        "ru": "заниматься чем-либо",
        "uk": "займатися чимось",
        "en": "be busy with"
      }
    },
    {
      "type": "input",
      "prompt": "Ik heb het … dat ik iets vergeten ben.",
      "answers": [
        "gevoel"
      ],
      "explanation": {
        "nl": "de indruk hebben dat",
        "ru": "иметь ощущение, что",
        "uk": "мати відчуття, що",
        "en": "feel that"
      }
    }
  ],
  "grammarExercises": [
    {
      "type": "choice",
      "prompt": "De school begint om 8:30. Om 7:45 is de juf er … .",
      "options": [
        "pas",
        "al",
        "net"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Al betekent eerder dan verwacht.",
        "ru": "Al — уже.",
        "uk": "Al — вже.",
        "en": "Al means already."
      }
    },
    {
      "type": "choice",
      "prompt": "Het is 7:45. De school begint … om 8:30.",
      "options": [
        "al",
        "nog",
        "pas"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Pas benadrukt dat iets later gebeurt.",
        "ru": "Pas — только, не раньше.",
        "uk": "Pas — лише, не раніше.",
        "en": "Pas means not until."
      }
    },
    {
      "type": "choice",
      "prompt": "De kinderen zijn weg, maar de juf werkt … .",
      "options": [
        "nog",
        "pas",
        "alweer"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Nog geeft aan dat iets doorgaat.",
        "ru": "Nog — всё ещё.",
        "uk": "Nog — все ще.",
        "en": "Nog means still."
      }
    },
    {
      "type": "choice",
      "prompt": "Ze heeft het zojuist gehoord. Ze heeft het … gehoord.",
      "options": [
        "pas",
        "net",
        "nog"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Net betekent zojuist.",
        "ru": "Net — только что.",
        "uk": "Net — щойно.",
        "en": "Net means just now."
      }
    },
    {
      "type": "choice",
      "prompt": "Ik … mijn lessen voor.",
      "options": [
        "bereid",
        "voorbereid",
        "bereiden"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Voorbereiden is scheidbaar.",
        "ru": "Voorbereiden — разделяемый глагол.",
        "uk": "Voorbereiden — відокремлюване дієслово.",
        "en": "Voorbereiden is separable."
      }
    },
    {
      "type": "choice",
      "prompt": "De juf kijkt de toetsen … .",
      "options": [
        "voor",
        "op",
        "na"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Nakijken wordt kijkt ... na.",
        "ru": "Nakijken разделяется.",
        "uk": "Nakijken відокремлюється.",
        "en": "Nakijken splits into kijkt ... na."
      }
    },
    {
      "type": "input",
      "prompt": "Ik moet de toetsen … .",
      "answers": [
        "nakijken"
      ],
      "explanation": {
        "nl": "Na moeten staat de infinitief.",
        "ru": "После moeten — инфинитив.",
        "uk": "Після moeten — інфінітив.",
        "en": "Use the infinitive after moeten."
      }
    },
    {
      "type": "input",
      "prompt": "Morgen … ik les. (geven)",
      "answers": [
        "geef"
      ],
      "explanation": {
        "nl": "Na morgen komt de persoonsvorm.",
        "ru": "После morgen стоит спрягаемый глагол.",
        "uk": "Після morgen стоїть дієслово.",
        "en": "The finite verb follows morgen."
      }
    },
    {
      "type": "input",
      "prompt": "Ik bereid mijn les … .",
      "answers": [
        "voor"
      ],
      "explanation": {
        "nl": "Voorbereiden is scheidbaar.",
        "ru": "Voorbereiden разделяется.",
        "uk": "Voorbereiden відокремлюється.",
        "en": "Voorbereiden is separable."
      }
    },
    {
      "type": "input",
      "prompt": "Ik moet rekening houden … mijn leerlingen.",
      "answers": [
        "met"
      ],
      "explanation": {
        "nl": "De vaste combinatie is rekening houden met.",
        "ru": "Устойчивое сочетание с met.",
        "uk": "Стале сполучення з met.",
        "en": "The fixed expression uses met."
      }
    }
  ],
  "sentences": [
    {
      "type": "model",
      "prompt": "ik / mijn les / voorbereiden",
      "answers": [
        "Ik bereid mijn les voor."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравни с примером.",
        "uk": "Порівняй із прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "om acht uur / ik / al / op school / zijn",
      "answers": [
        "Om acht uur ben ik al op school."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравни с примером.",
        "uk": "Порівняй із прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "de juf / de toetsen / moeten / nakijken",
      "answers": [
        "De juf moet de toetsen nakijken."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравни с примером.",
        "uk": "Порівняй із прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "na de lunch / wij / de planning / bespreken",
      "answers": [
        "Na de lunch bespreken wij de planning."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравни с примером.",
        "uk": "Порівняй із прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "ik / rekening houden met / de kinderen",
      "answers": [
        "Ik houd rekening met de kinderen."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравни с примером.",
        "uk": "Порівняй із прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Schrijf twee zinnen met al en pas over je ochtend.",
      "answers": [
        "Ik ben om zeven uur al wakker. Mijn werk begint pas om negen uur."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравни с примером.",
        "uk": "Порівняй із прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Schrijf een kort bericht aan een collega over een drukke werkdag.",
      "answers": [
        "Hoi, ik heb vandaag veel werk. Kunnen we morgen overleggen?"
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравни с примером.",
        "uk": "Порівняй із прикладом.",
        "en": "Compare with the example."
      }
    }
  ],
  "repeat": [],
  "discussion": [
    "Vertel hoe de dag van de juf begint.",
    "Wat doet de juf tijdens de pauzes?",
    "Waarom hebben kinderen soms verschillende uitleg nodig?",
    "Wat moet jij na je werk of school nog doen?",
    "Maak een planning voor een ideale werkdag.",
    "Speel een gesprek tussen een ouder en een leerkracht over een toets.",
    "Je collega heeft te veel werk. Bedenk drie manieren om te helpen.",
    "Vergelijk jouw dag met die van de juf."
  ],
  "transcriptAllowed": false,
  "transcriptSummary": "0:00–0:24 — De werkdag van de juf begint vroeg. Om kwart voor acht (7:45) is ze al op school, voordat de kinderen er zijn. Ze bekijkt haar planning, bereidt de lessen voor en maakt het lokaal in orde. Ook heeft ze overleg met haar collega's.\n\n0:24–0:54 — Wanneer de leerlingen op school zijn, begint de klas met een kringgesprek. Daarna gaan de lessen verder. Tijdens de ochtendpauze kan de juf niet echt pauze houden, want ze is pleinwacht. Ze moet buiten op de kinderen letten.\n\n0:54–1:18 — De juf geeft onder andere rekenen. Niet alle leerlingen begrijpen de les op dezelfde manier. Sommige kinderen hebben meer hulp of een andere uitleg nodig. Daarom bereidt de juf de rekenles op drie verschillende manieren voor. Zo houdt ze rekening met de behoeften van de leerlingen.\n\n1:18–1:42 — Tijdens de lunch praten de juffen met elkaar over hun werk. Ze bespreken hoe de lessen zijn gegaan. Ook tijdens deze pauze zijn ze dus met school bezig.\n\n1:42–2:05 — Bij de gymles verandert de planning: de juf moet ook andere leerlingen lesgeven en krijgt daardoor een extra grote groep. Later oefenen de kinderen voor hun eindmusical. De juf begeleidt ook deze activiteit.\n\n2:05–2:45 — Als de kinderen naar huis gaan, is de werkdag van de juf nog niet voorbij. Ze kijkt het werk van de leerlingen na, bekijkt toetsresultaten en belt een ouder. Ze werkt na de lessen nog ongeveer drie uur. Om zes uur 's avonds is ze meer dan tien uur op school geweest."
});

VIDEO_LESSONS.push({
  "id": "goedkoop-boodschappen-doen",
  "published": true,
  "level": "A2",
  "topic": "food",
  "grammar": [
    "present",
    "past",
    "order",
    "separable",
    "other"
  ],
  "start": 0,
  "end": 122,
  "youtube": "lxNUKr6-Pfk",
  "title": "Goedkoop boodschappen doen – Hoe kun je besparen?",
  "description": {
    "nl": "40–60 minuten oefenen · Prijzen vergelijken en besparen.",
    "ru": "40–60 минут практики · Сравнение цен и экономия.",
    "uk": "40–60 хвилин практики · Порівняння цін та економія.",
    "en": "40–60 minutes of practice · Comparing prices and saving money."
  },
  "publisher": "Consumentenbond",
  "sourceUrl": "https://youtu.be/lxNUKr6-Pfk",
  "background": {
    "nl": "De cijfers komen uit het onderzoek in de video en zijn geen actuele supermarktprijzen. Bekijk de video en luister opnieuw naar de fragmenten bij de vragen.",
    "ru": "Цифры относятся к исследованию в видео, а не к текущим ценам. Посмотри видео и переслушай фрагменты к вопросам.",
    "uk": "Цифри стосуються дослідження у відео, а не поточних цін. Переглянь відео та переслухай фрагменти до запитань.",
    "en": "Figures are from the study in the video, not current prices. Watch and revisit the sections for the questions."
  },
  "warmup": [
    "Waar doe jij meestal boodschappen?",
    "Hoe vaak ga je naar de supermarkt?",
    "Welke producten koop je elke week?",
    "Vergelijk je prijzen voordat je iets koopt?",
    "Koop je liever bekende merken of goedkopere alternatieven?"
  ],
  "vocabulary": [
    {
      "term": "besparen",
      "meanings": {
        "nl": "minder geld uitgeven",
        "ru": "экономить",
        "uk": "заощаджувати",
        "en": "save money"
      },
      "example": "Ik bespaar op boodschappen."
    },
    {
      "term": "geld kwijt zijn aan",
      "meanings": {
        "nl": "geld uitgeven aan iets",
        "ru": "тратить деньги на",
        "uk": "витрачати гроші на",
        "en": "spend money on"
      },
      "example": "Ik ben veel geld kwijt aan eten."
    },
    {
      "term": "steeds duurder worden",
      "meanings": {
        "nl": "in prijs blijven toenemen",
        "ru": "становиться всё дороже",
        "uk": "ставати дедалі дорожчим",
        "en": "keep getting more expensive"
      },
      "example": "Groente wordt steeds duurder."
    },
    {
      "term": "het broodbeleg",
      "meanings": {
        "nl": "eten dat je op brood doet",
        "ru": "начинка для бутербродов",
        "uk": "начинка для бутербродів",
        "en": "sandwich topping"
      },
      "example": "Ik koop broodbeleg voor de lunch."
    },
    {
      "term": "de basisboodschappen",
      "meanings": {
        "nl": "gewone noodzakelijke boodschappen",
        "ru": "основные покупки",
        "uk": "основні покупки",
        "en": "basic groceries"
      },
      "example": "Melk hoort bij mijn basisboodschappen."
    },
    {
      "term": "flink",
      "meanings": {
        "nl": "behoorlijk veel",
        "ru": "значительно",
        "uk": "значно",
        "en": "considerably"
      },
      "example": "De prijs is flink gestegen."
    },
    {
      "term": "het prijsverschil",
      "meanings": {
        "nl": "het verschil tussen twee prijzen",
        "ru": "разница в цене",
        "uk": "різниця в ціні",
        "en": "price difference"
      },
      "example": "Het prijsverschil is groot."
    },
    {
      "term": "vergeleken met",
      "meanings": {
        "nl": "als je iets naast iets anders zet",
        "ru": "по сравнению с",
        "uk": "порівняно з",
        "en": "compared with"
      },
      "example": "Dit is goedkoop vergeleken met vorig jaar."
    },
    {
      "term": "het afwasmiddel",
      "meanings": {
        "nl": "middel om de vaat schoon te maken",
        "ru": "средство для мытья посуды",
        "uk": "засіб для миття посуду",
        "en": "dishwashing liquid"
      },
      "example": "Het afwasmiddel is op."
    },
    {
      "term": "stijgen",
      "meanings": {
        "nl": "hoger worden",
        "ru": "расти, повышаться",
        "uk": "зростати",
        "en": "rise"
      },
      "example": "De prijzen stijgen."
    },
    {
      "term": "ongemerkt",
      "meanings": {
        "nl": "zonder dat je het merkt",
        "ru": "незаметно",
        "uk": "непомітно",
        "en": "unnoticed"
      },
      "example": "De kosten stijgen ongemerkt."
    },
    {
      "term": "meevallen",
      "meanings": {
        "nl": "beter zijn dan verwacht",
        "ru": "оказаться лучше ожидаемого",
        "uk": "виявитися кращим за очікуване",
        "en": "be better than expected"
      },
      "example": "De prijs valt mee."
    },
    {
      "term": "last hebben van",
      "meanings": {
        "nl": "hinder ondervinden door iets",
        "ru": "испытывать неудобства из-за",
        "uk": "мати проблеми через",
        "en": "be affected by"
      },
      "example": "Ik heb last van de hoge prijzen."
    },
    {
      "term": "er nu eenmaal bij horen",
      "meanings": {
        "nl": "iets zijn wat je moet accepteren",
        "ru": "быть неизбежной частью чего-либо",
        "uk": "бути неминучою частиною чогось",
        "en": "be part of life"
      },
      "example": "Soms gaat iets mis; dat hoort er nu eenmaal bij."
    },
    {
      "term": "het A-merk",
      "meanings": {
        "nl": "een bekend merk",
        "ru": "известный бренд",
        "uk": "відомий бренд",
        "en": "major brand"
      },
      "example": "Dit A-merk is duur."
    },
    {
      "term": "het alternatief",
      "meanings": {
        "nl": "een andere mogelijkheid",
        "ru": "альтернатива",
        "uk": "альтернатива",
        "en": "alternative"
      },
      "example": "Ik zoek een goedkoper alternatief."
    },
    {
      "term": "duurder uit zijn",
      "meanings": {
        "nl": "uiteindelijk meer betalen",
        "ru": "в итоге платить дороже",
        "uk": "зрештою платити дорожче",
        "en": "end up paying more"
      },
      "example": "In deze winkel ben ik duurder uit."
    },
    {
      "term": "het maakt niet uit",
      "meanings": {
        "nl": "het is niet belangrijk welke keuze",
        "ru": "не имеет значения",
        "uk": "не має значення",
        "en": "it does not matter"
      },
      "example": "Het maakt niet uit welke winkel we kiezen."
    },
    {
      "term": "in de buurt",
      "meanings": {
        "nl": "niet ver weg",
        "ru": "поблизости",
        "uk": "поблизу",
        "en": "nearby"
      },
      "example": "Er is een supermarkt in de buurt."
    },
    {
      "term": "de uitslag",
      "meanings": {
        "nl": "het resultaat van een onderzoek of test",
        "ru": "результат",
        "uk": "результат",
        "en": "result"
      },
      "example": "De uitslag van het onderzoek is bekend."
    }
  ],
  "questions": [
    {
      "type": "choice",
      "prompt": "0:00–0:19 · Wat is het hoofdonderwerp?",
      "options": [
        "Gezond koken",
        "Geld besparen op boodschappen",
        "Werken in een supermarkt"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Het gaat over boodschappenprijzen.",
        "ru": "Речь о ценах на покупки.",
        "uk": "Йдеться про ціни на покупки.",
        "en": "It is about grocery prices."
      }
    },
    {
      "type": "choice",
      "prompt": "0:00–0:19 · Welke producten noemen de klanten?",
      "options": [
        "Broodbeleg en aardappelen",
        "Vis en rijst",
        "Appels en bananen"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Een klant noemt broodbeleg en aardappelen.",
        "ru": "Покупатель упоминает начинку для бутербродов и картофель.",
        "uk": "Покупець згадує начинку для бутербродів і картоплю.",
        "en": "A customer mentions sandwich toppings and potatoes."
      }
    },
    {
      "type": "choice",
      "prompt": "0:19–0:28 · Welke basisproducten worden als voorbeeld genoemd?",
      "options": [
        "Pasta en vlees",
        "Melk en koffie",
        "Eieren en rijst"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Melk en koffie zijn voorbeelden.",
        "ru": "Молоко и кофе приведены в пример.",
        "uk": "Молоко й кава наведені як приклади.",
        "en": "Milk and coffee are examples."
      }
    },
    {
      "type": "choice",
      "prompt": "0:28–0:44 · Hoeveel duurder waren basisproducten in oktober volgens het onderzoek?",
      "options": [
        "10%",
        "36%",
        "30%"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "De reportage noemt 30% ten opzichte van twee jaar eerder.",
        "ru": "В репортаже указано 30% по сравнению с двумя годами ранее.",
        "uk": "У репортажі зазначено 30% порівняно з двома роками раніше.",
        "en": "The report says 30% compared with two years earlier."
      }
    },
    {
      "type": "choice",
      "prompt": "0:36–0:50 · Welk product was 101% duurder geworden?",
      "options": [
        "Afwasmiddel",
        "Koffie",
        "Boter"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Het voorbeeld is een fles afwasmiddel.",
        "ru": "Пример — бутылка средства для посуды.",
        "uk": "Приклад — пляшка засобу для посуду.",
        "en": "The example is a bottle of dishwashing liquid."
      }
    },
    {
      "type": "choice",
      "prompt": "0:50–1:10 · Welke producten vindt een klant erg duur?",
      "options": [
        "Thee en brood",
        "Kaas, boter en olie",
        "Paprika en melk"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "De klant noemt kaas, boter en olie.",
        "ru": "Покупатель называет сыр, масло и растительное масло.",
        "uk": "Покупець називає сир, масло й олію.",
        "en": "The customer mentions cheese, butter and oil."
      }
    },
    {
      "type": "choice",
      "prompt": "1:10–1:26 · Hoeveel duurder waren A-merken dan goedkopere alternatieven volgens dit onderzoek?",
      "options": [
        "40%",
        "30%",
        "53%"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "In het onderzoek was het verschil 53%.",
        "ru": "В исследовании разница составляла 53%.",
        "uk": "У дослідженні різниця становила 53%.",
        "en": "The study reported a 53% difference."
      }
    },
    {
      "type": "choice",
      "prompt": "1:10–1:26 · Wat vindt de geïnterviewde belangrijk bij de keuze van een winkel?",
      "options": [
        "Dat de winkel dichtbij is",
        "Dat de winkel groot is",
        "Dat er alleen A-merken zijn"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "De afstand is belangrijk voor deze klant.",
        "ru": "Для покупателя важно расстояние.",
        "uk": "Для покупця важлива відстань.",
        "en": "Distance matters to this customer."
      }
    },
    {
      "type": "choice",
      "prompt": "1:26–1:34 · Welke supermarkt was volgens dit onderzoek het goedkoopst?",
      "options": [
        "Spar",
        "Dirk",
        "Albert Heijn"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Dirk was toen het goedkoopst volgens dit onderzoek.",
        "ru": "По этому исследованию тогда дешевле всего был Dirk.",
        "uk": "За цим дослідженням тоді найдешевшим був Dirk.",
        "en": "Dirk was cheapest in that study."
      }
    },
    {
      "type": "choice",
      "prompt": "1:34–1:42 · Welke supermarkt was volgens dit onderzoek het duurst?",
      "options": [
        "Lidl",
        "Dirk",
        "Spar"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Spar was in dit onderzoek het duurst.",
        "ru": "В этом исследовании самым дорогим был Spar.",
        "uk": "У цьому дослідженні найдорожчим був Spar.",
        "en": "Spar was most expensive in that study."
      }
    }
  ],
  "review": [
    {
      "type": "choice",
      "prompt": "Ik wil geld … door minder te kopen.",
      "options": [
        "stijgen",
        "besparen",
        "merken"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "minder geld uitgeven",
        "ru": "экономить",
        "uk": "заощаджувати",
        "en": "save money"
      }
    },
    {
      "type": "input",
      "prompt": "Ik ben veel geld kwijt … boodschappen.",
      "answers": [
        "aan"
      ],
      "explanation": {
        "nl": "geld uitgeven aan iets",
        "ru": "тратить деньги на",
        "uk": "витрачати гроші на",
        "en": "spend money on"
      }
    },
    {
      "type": "choice",
      "prompt": "De producten kosten elke maand meer. Ze worden … .",
      "options": [
        "steeds goedkoper",
        "steeds duurder",
        "even duur"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "in prijs blijven toenemen",
        "ru": "становиться всё дороже",
        "uk": "ставати дедалі дорожчим",
        "en": "keep getting more expensive"
      }
    },
    {
      "type": "choice",
      "prompt": "Kaas en ham voor op brood zijn … .",
      "options": [
        "afwasmiddel",
        "broodbeleg",
        "alternatieven"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "eten dat je op brood doet",
        "ru": "начинка для бутербродов",
        "uk": "начинка для бутербродів",
        "en": "sandwich topping"
      }
    },
    {
      "type": "choice",
      "prompt": "Melk en brood zijn voorbeelden van … .",
      "options": [
        "basisboodschappen",
        "uitslagen",
        "prijsverschillen"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "gewone noodzakelijke boodschappen",
        "ru": "основные покупки",
        "uk": "основні покупки",
        "en": "basic groceries"
      }
    },
    {
      "type": "input",
      "prompt": "De prijs is behoorlijk gestegen. De prijs is … gestegen.",
      "answers": [
        "flink"
      ],
      "explanation": {
        "nl": "behoorlijk veel",
        "ru": "значительно",
        "uk": "значно",
        "en": "considerably"
      }
    },
    {
      "type": "choice",
      "prompt": "De ene winkel vraagt €2 en de andere €3. Het … is €1.",
      "options": [
        "prijsverschil",
        "A-merk",
        "alternatief"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "het verschil tussen twee prijzen",
        "ru": "разница в цене",
        "uk": "різниця в ціні",
        "en": "price difference"
      }
    },
    {
      "type": "input",
      "prompt": "Dit is duur vergeleken … vorig jaar.",
      "answers": [
        "met"
      ],
      "explanation": {
        "nl": "als je iets naast iets anders zet",
        "ru": "по сравнению с",
        "uk": "порівняно з",
        "en": "compared with"
      }
    },
    {
      "type": "choice",
      "prompt": "Ik was de borden met … .",
      "options": [
        "broodbeleg",
        "afwasmiddel",
        "olie"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "middel om de vaat schoon te maken",
        "ru": "средство для мытья посуды",
        "uk": "засіб для миття посуду",
        "en": "dishwashing liquid"
      }
    },
    {
      "type": "choice",
      "prompt": "De prijzen worden hoger. Ze … .",
      "options": [
        "dalen",
        "stijgen",
        "besparen"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "hoger worden",
        "ru": "расти, повышаться",
        "uk": "зростати",
        "en": "rise"
      }
    },
    {
      "type": "input",
      "prompt": "Ik merkte de verandering niet. Het gebeurde … .",
      "answers": [
        "ongemerkt"
      ],
      "explanation": {
        "nl": "zonder dat je het merkt",
        "ru": "незаметно",
        "uk": "непомітно",
        "en": "unnoticed"
      }
    },
    {
      "type": "choice",
      "prompt": "Ik dacht dat het €10 kostte, maar het kost €5. De prijs … .",
      "options": [
        "valt tegen",
        "valt mee",
        "stijgt"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "beter zijn dan verwacht",
        "ru": "оказаться лучше ожидаемого",
        "uk": "виявитися кращим за очікуване",
        "en": "be better than expected"
      }
    },
    {
      "type": "input",
      "prompt": "Ik heb last … de hoge prijzen.",
      "answers": [
        "van"
      ],
      "explanation": {
        "nl": "hinder ondervinden door iets",
        "ru": "испытывать неудобства из-за",
        "uk": "мати проблеми через",
        "en": "be affected by"
      }
    },
    {
      "type": "input",
      "prompt": "Soms moet je wachten. Dat hoort er nu eenmaal … .",
      "answers": [
        "bij"
      ],
      "explanation": {
        "nl": "iets zijn wat je moet accepteren",
        "ru": "быть неизбежной частью чего-либо",
        "uk": "бути неминучою частиною чогось",
        "en": "be part of life"
      }
    },
    {
      "type": "choice",
      "prompt": "Een bekend merk noemen we een … .",
      "options": [
        "alternatief",
        "A-merk",
        "uitslag"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "een bekend merk",
        "ru": "известный бренд",
        "uk": "відомий бренд",
        "en": "major brand"
      }
    },
    {
      "type": "choice",
      "prompt": "Dit product is te duur. Ik zoek een goedkoper … .",
      "options": [
        "prijsverschil",
        "alternatief",
        "afwasmiddel"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "een andere mogelijkheid",
        "ru": "альтернатива",
        "uk": "альтернатива",
        "en": "alternative"
      }
    },
    {
      "type": "choice",
      "prompt": "Hier betaal ik meer. Ik ben hier … uit.",
      "options": [
        "goedkoper",
        "duurder",
        "dichterbij"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "uiteindelijk meer betalen",
        "ru": "в итоге платить дороже",
        "uk": "зрештою платити дорожче",
        "en": "end up paying more"
      }
    },
    {
      "type": "input",
      "prompt": "Beide winkels zijn prima. Het maakt niet … .",
      "answers": [
        "uit"
      ],
      "explanation": {
        "nl": "het is niet belangrijk welke keuze",
        "ru": "не имеет значения",
        "uk": "не має значення",
        "en": "it does not matter"
      }
    },
    {
      "type": "input",
      "prompt": "De winkel is dichtbij. Hij is in de … .",
      "answers": [
        "buurt"
      ],
      "explanation": {
        "nl": "niet ver weg",
        "ru": "поблизости",
        "uk": "поблизу",
        "en": "nearby"
      }
    },
    {
      "type": "choice",
      "prompt": "Ik wil het resultaat van het onderzoek zien. Ik wil de … zien.",
      "options": [
        "uitslag",
        "prijs",
        "boodschappen"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "het resultaat van een onderzoek of test",
        "ru": "результат",
        "uk": "результат",
        "en": "result"
      }
    }
  ],
  "grammarExercises": [
    {
      "type": "choice",
      "prompt": "Deze melk kost €1. Die melk kost €2. Deze melk is … .",
      "options": [
        "goedkoper",
        "goedkoopst",
        "duurder"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Vergelijk twee producten met goedkoper.",
        "ru": "Для сравнения используется goedkoper.",
        "uk": "Для порівняння вживаємо goedkoper.",
        "en": "Use goedkoper to compare two products."
      }
    },
    {
      "type": "choice",
      "prompt": "Van alle drie winkels heeft A de laagste prijzen. A is het … .",
      "options": [
        "goedkoop",
        "goedkoper",
        "goedkoopst"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "De overtreffende trap is goedkoopst.",
        "ru": "Превосходная степень — goedkoopst.",
        "uk": "Найвищий ступінь — goedkoopst.",
        "en": "The superlative is goedkoopst."
      }
    },
    {
      "type": "choice",
      "prompt": "Koffie is duurder … thee.",
      "options": [
        "als",
        "dan",
        "van"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Na een vergrotende trap gebruik je dan.",
        "ru": "После сравнительной степени — dan.",
        "uk": "Після вищого ступеня — dan.",
        "en": "Use dan after a comparative."
      }
    },
    {
      "type": "choice",
      "prompt": "Beide producten kosten €2. Ze zijn even duur … elkaar.",
      "options": [
        "als",
        "dan",
        "met"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Bij gelijkheid gebruik je even ... als.",
        "ru": "При равенстве — even ... als.",
        "uk": "При рівності — even ... als.",
        "en": "Use even ... als for equality."
      }
    },
    {
      "type": "choice",
      "prompt": "De prijzen … elke maand. (stijgen)",
      "options": [
        "stijgt",
        "stijgen",
        "gestegen"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Prijzen is meervoud.",
        "ru": "Prijzen — множественное число.",
        "uk": "Prijzen — множина.",
        "en": "Prijzen is plural."
      }
    },
    {
      "type": "input",
      "prompt": "De prijs is gisteren … . (stijgen)",
      "answers": [
        "gestegen"
      ],
      "explanation": {
        "nl": "Het perfectum is is gestegen.",
        "ru": "Перфект: is gestegen.",
        "uk": "Перфект: is gestegen.",
        "en": "The perfect is is gestegen."
      }
    },
    {
      "type": "input",
      "prompt": "De prijs valt gelukkig … .",
      "answers": [
        "mee"
      ],
      "explanation": {
        "nl": "Meevallen is scheidbaar.",
        "ru": "Meevallen — разделяемый глагол.",
        "uk": "Meevallen — відокремлюване дієслово.",
        "en": "Meevallen is separable."
      }
    },
    {
      "type": "input",
      "prompt": "Ik wil minder geld … . (uitgeven)",
      "answers": [
        "uitgeven"
      ],
      "explanation": {
        "nl": "Na willen staat de infinitief.",
        "ru": "После willen — инфинитив.",
        "uk": "Після willen — інфінітив.",
        "en": "Use the infinitive after willen."
      }
    },
    {
      "type": "input",
      "prompt": "Vandaag … ik boodschappen. (doen)",
      "answers": [
        "doe"
      ],
      "explanation": {
        "nl": "Na vandaag komt de persoonsvorm.",
        "ru": "После vandaag — спрягаемый глагол.",
        "uk": "Після vandaag — дієслово.",
        "en": "The finite verb follows vandaag."
      }
    },
    {
      "type": "choice",
      "prompt": "Ik koop dit merk, omdat het goedkoper … .",
      "options": [
        "is",
        "zijn",
        "ben"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "In de bijzin staat het werkwoord achteraan.",
        "ru": "В придаточном глагол в конце.",
        "uk": "У підрядному реченні дієслово в кінці.",
        "en": "The verb goes at the end of the subordinate clause."
      }
    }
  ],
  "sentences": [
    {
      "type": "model",
      "prompt": "ik / veel geld / kwijt zijn aan / boodschappen",
      "answers": [
        "Ik ben veel geld kwijt aan boodschappen."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "deze winkel / goedkoper / zijn / dan / die winkel",
      "answers": [
        "Deze winkel is goedkoper dan die winkel."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "de prijzen / vorig jaar / stijgen (perfectum)",
      "answers": [
        "De prijzen zijn vorig jaar gestegen."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "gelukkig / de prijs / meevallen",
      "answers": [
        "Gelukkig valt de prijs mee."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "ik / een goedkoper alternatief / zoeken",
      "answers": [
        "Ik zoek een goedkoper alternatief."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Schrijf twee zinnen waarin je twee winkels vergelijkt.",
      "answers": [
        "Winkel A is goedkoper dan winkel B. Winkel B is dichterbij."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Schrijf drie tips om minder geld uit te geven aan boodschappen.",
      "answers": [
        "Maak een lijstje. Vergelijk prijzen. Koop alleen wat je nodig hebt."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    }
  ],
  "repeat": [],
  "discussion": [
    "Welke boodschappen vind jij tegenwoordig duur?",
    "Wat doe je als een product te duur is?",
    "Vertel over een aankoop waarvan de prijs meeviel.",
    "Wat is belangrijker voor jou: afstand, prijs of kwaliteit? Waarom?",
    "Speel een gesprek: twee vrienden kiezen een supermarkt.",
    "Je hebt €25 voor boodschappen voor twee dagen. Maak samen een lijst.",
    "Vergelijk twee denkbeeldige winkels: melk kost €1,20 bij A en €1,50 bij B; brood kost €2 bij A en €1,80 bij B.",
    "Vertel in vijf zinnen wat je uit de reportage hebt geleerd."
  ],
  "transcriptAllowed": false,
  "transcriptSummary": "0:00–0:19 — In deze reportage van de Consumentenbond gaat het over geld besparen op boodschappen. Klanten merken dat ze steeds meer geld kwijt zijn aan hun dagelijkse aankopen. Een klant noemt bijvoorbeeld broodbeleg en aardappelen.\n\n0:19–0:44 — De Consumentenbond heeft de prijzen van basisboodschappen onderzocht. Dat zijn gewone producten die veel mensen regelmatig kopen, zoals melk en koffie. In oktober waren deze producten volgens het onderzoek gemiddeld 30 procent duurder dan twee jaar eerder.\n\n0:36–0:50 — Bij sommige producten was het prijsverschil nog veel groter. Een voorbeeld is een fles afwasmiddel: die was volgens de reportage 101 procent duurder geworden. Dat betekent dat de prijs meer dan verdubbeld was.\n\n0:50–1:10 — De klanten vertellen hoe ze de hogere prijzen ervaren. Een klant vindt vooral kaas, boter en olie erg duur. De stijgende kosten hebben invloed op hoeveel geld mensen aan boodschappen uitgeven.\n\n1:10–1:26 — Een manier om te besparen is bekende merken vergelijken met goedkopere alternatieven. Volgens het onderzoek waren A-merken 53 procent duurder dan die alternatieven. Toch kiest niet iedereen alleen op basis van de prijs. Voor een geïnterviewde klant is het bijvoorbeeld belangrijk dat de supermarkt in de buurt is.\n\n1:26–1:42 — De Consumentenbond heeft ook supermarkten met elkaar vergeleken. Dirk was volgens dit onderzoek de goedkoopste supermarkt en Spar de duurste. Deze cijfers en resultaten horen bij het onderzoek uit de video en geven niet automatisch de huidige prijzen weer.\n\nDe laatste seconden van de video zijn niet opgenomen in de aangeleverde ondertiteling. Daarom gaan de luistervragen alleen over de hierboven beschreven fragmenten."
});


VIDEO_LESSONS.push({
  "id": "tweedehands-kleding",
  "published": true,
  "level": "A2",
  "topic": "daily",
  "grammar": [
    "present",
    "order",
    "separable",
    "other"
  ],
  "minutes": 50,
  "start": 0,
  "end": 144,
  "youtube": "Bur4X6uDjWI",
  "title": "Tweedehands kleding – Winkels en winkelen",
  "description": {
    "nl": "Leer praten over kleding, prijzen en tweedehandswinkels.",
    "ru": "Учитесь говорить об одежде, ценах и секонд-хендах.",
    "uk": "Навчіться говорити про одяг, ціни та секонд-хенди.",
    "en": "Learn to talk about clothes, prices and second-hand shops."
  },
  "publisher": "NOS Jeugdjournaal",
  "sourceUrl": "https://youtu.be/Bur4X6uDjWI",
  "background": {
    "nl": "In deze reportage vertelt Jenny over de tweedehandswinkel van haar ouders. Denk na over jouw eigen koopgewoontes.",
    "ru": "В репортаже Дженни рассказывает о магазине родителей. Подумайте о своих покупках.",
    "uk": "У репортажі Дженні розповідає про магазин батьків. Подумайте про свої покупки.",
    "en": "Jenny talks about her parents' second-hand shop. Think about your shopping habits."
  },
  "warmup": [
    "Waar koop jij meestal kleding?",
    "Hoe vaak koop je iets nieuws?",
    "Wat vind je belangrijk: de prijs of de kwaliteit?",
    "Ben je ooit in een tweedehandswinkel geweest?",
    "Wat doe je met kleding die je niet meer draagt?"
  ],
  "vocabulary": [
    {
      "term": "tweedehands",
      "meanings": {
        "nl": "al eerder gebruikt",
        "ru": "подержанный",
        "uk": "вживаний",
        "en": "second-hand"
      },
      "example": "Ik koop tweedehands kleding."
    },
    {
      "term": "het kledingstuk",
      "meanings": {
        "nl": "één ding dat je draagt",
        "ru": "предмет одежды",
        "uk": "предмет одягу",
        "en": "item of clothing"
      },
      "example": "Dit kledingstuk kost vijf euro."
    },
    {
      "term": "de kledingwinkel",
      "meanings": {
        "nl": "winkel waar je kleding koopt",
        "ru": "магазин одежды",
        "uk": "магазин одягу",
        "en": "clothing shop"
      },
      "example": "Zij werkt in een kledingwinkel."
    },
    {
      "term": "meehelpen",
      "meanings": {
        "nl": "samen met iemand helpen",
        "ru": "помогать",
        "uk": "допомагати",
        "en": "help out"
      },
      "example": "Jenny helpt mee in de winkel."
    },
    {
      "term": "regelmatig",
      "meanings": {
        "nl": "vaak, met tussenpozen",
        "ru": "регулярно",
        "uk": "регулярно",
        "en": "regularly"
      },
      "example": "Ik kom hier regelmatig."
    },
    {
      "term": "weghangen",
      "meanings": {
        "nl": "iets op een hanger of plek hangen",
        "ru": "развешивать",
        "uk": "розвішувати",
        "en": "hang up"
      },
      "example": "Ik hang de jas weg."
    },
    {
      "term": "rondkijken",
      "meanings": {
        "nl": "kijken wat er allemaal is",
        "ru": "осматриваться",
        "uk": "роздивлятися",
        "en": "look around"
      },
      "example": "We kijken even rond."
    },
    {
      "term": "binnenkomen",
      "meanings": {
        "nl": "naar binnen komen; aankomen",
        "ru": "поступать, входить",
        "uk": "надходити, входити",
        "en": "come in, arrive"
      },
      "example": "Er komen nieuwe spullen binnen."
    },
    {
      "term": "druk",
      "meanings": {
        "nl": "met veel werk of mensen",
        "ru": "оживлённый, загруженный",
        "uk": "людний, зайнятий",
        "en": "busy"
      },
      "example": "Het is druk in de winkel."
    },
    {
      "term": "gebruikt",
      "meanings": {
        "nl": "niet nieuw",
        "ru": "бывший в употреблении",
        "uk": "вживаний",
        "en": "used"
      },
      "example": "Deze tas is gebruikt."
    },
    {
      "term": "recyclen",
      "meanings": {
        "nl": "materiaal opnieuw gebruiken",
        "ru": "перерабатывать",
        "uk": "переробляти",
        "en": "recycle"
      },
      "example": "We kunnen materiaal recyclen."
    },
    {
      "term": "een nieuw leven geven",
      "meanings": {
        "nl": "iets opnieuw nuttig maken",
        "ru": "дать новую жизнь",
        "uk": "дати нове життя",
        "en": "give a new life"
      },
      "example": "Ik geef oude kleding een nieuw leven."
    },
    {
      "term": "de prijs",
      "meanings": {
        "nl": "het bedrag dat je betaalt",
        "ru": "цена",
        "uk": "ціна",
        "en": "price"
      },
      "example": "De prijs is laag."
    },
    {
      "term": "uitmaken",
      "meanings": {
        "nl": "belangrijk zijn, verschil maken",
        "ru": "иметь значение",
        "uk": "мати значення",
        "en": "matter"
      },
      "example": "Maakt de prijs iets uit?"
    },
    {
      "term": "goedkoper",
      "meanings": {
        "nl": "minder duur",
        "ru": "дешевле",
        "uk": "дешевше",
        "en": "cheaper"
      },
      "example": "Deze broek is goedkoper."
    },
    {
      "term": "af en toe",
      "meanings": {
        "nl": "soms",
        "ru": "время от времени",
        "uk": "час від часу",
        "en": "occasionally"
      },
      "example": "Ik koop af en toe iets nieuws."
    },
    {
      "term": "het milieu",
      "meanings": {
        "nl": "de natuurlijke omgeving",
        "ru": "окружающая среда",
        "uk": "довкілля",
        "en": "environment"
      },
      "example": "Hergebruik is goed voor het milieu."
    },
    {
      "term": "zonde",
      "meanings": {
        "nl": "jammer; verspilling",
        "ru": "жалко, расточительно",
        "uk": "шкода",
        "en": "a waste"
      },
      "example": "Het is zonde om goede kleding weg te gooien."
    },
    {
      "term": "kiezen voor",
      "meanings": {
        "nl": "een voorkeur geven aan",
        "ru": "выбирать",
        "uk": "обирати",
        "en": "choose"
      },
      "example": "Ik kies voor tweedehands."
    },
    {
      "term": "niet per se",
      "meanings": {
        "nl": "niet noodzakelijk",
        "ru": "не обязательно",
        "uk": "не обов’язково",
        "en": "not necessarily"
      },
      "example": "Goedkoop is niet per se slecht."
    }
  ],
  "questions": [
    {
      "type": "choice",
      "prompt": "Hoe oud is Jenny?",
      "options": [
        "10 jaar",
        "12 jaar",
        "15 jaar"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Jenny is twaalf.",
        "ru": "Дженни 12 лет.",
        "uk": "Дженні 12 років.",
        "en": "Jenny is twelve."
      }
    },
    {
      "type": "choice",
      "prompt": "Van wie is de kledingwinkel?",
      "options": [
        "Van haar ouders",
        "Van haar school",
        "Van haar vriendin"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Haar ouders hebben de winkel.",
        "ru": "Магазин принадлежит её родителям.",
        "uk": "Магазин належить її батькам.",
        "en": "Her parents own the shop."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat doet Jenny vooral in de winkel?",
      "options": [
        "Ze maakt nieuwe kleding",
        "Ze bezorgt pakketten",
        "Ze maakt kaartjes voor kleding"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Ze schrijft kaartjes en maakt ze vast.",
        "ru": "Она подписывает и прикрепляет бирки.",
        "uk": "Вона підписує та прикріплює бірки.",
        "en": "She writes and attaches tags."
      }
    },
    {
      "type": "choice",
      "prompt": "Hoeveel kledingstukken krijgt haar vader op heel drukke dagen ongeveer te zien?",
      "options": [
        "Een paar honderd",
        "Een paar duizend",
        "Ongeveer tien"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Haar vader schat een paar duizend.",
        "ru": "Отец оценивает количество в несколько тысяч.",
        "uk": "Батько оцінює кількість у кілька тисяч.",
        "en": "Her father estimates a few thousand."
      }
    },
    {
      "type": "choice",
      "prompt": "Waarom is het gezin blij met meer tweedehandswinkels?",
      "options": [
        "Gebruikte kleding dragen wordt normaler",
        "Nieuwe kleding wordt gratis",
        "Er zijn minder klanten"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Tweedehands dragen wordt gewoner.",
        "ru": "Носить подержанную одежду становится привычнее.",
        "uk": "Носити вживаний одяг стає звичніше.",
        "en": "Wearing used clothes becomes more normal."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat is volgens een klant een voordeel van de lagere prijs?",
      "options": [
        "Je hoeft niets te wassen",
        "Je kunt meer kopen",
        "Je krijgt altijd nieuwe kleding"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Met hetzelfde geld kun je meer kopen.",
        "ru": "На те же деньги можно купить больше.",
        "uk": "За ті самі гроші можна купити більше.",
        "en": "You can buy more with the same money."
      }
    },
    {
      "type": "choice",
      "prompt": "Van wie dragen kinderen soms kleding?",
      "options": [
        "Van hun docent",
        "Van hun buren",
        "Van hun oudere broer of zus"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Kleding kan van oudere broers of zussen komen.",
        "ru": "Одежда может достаться от старших братьев или сестёр.",
        "uk": "Одяг може дістатися від старших братів або сестер.",
        "en": "Clothes can come from older siblings."
      }
    },
    {
      "type": "choice",
      "prompt": "Hoeveel kinderen dragen volgens de peiling af en toe tweedehands?",
      "options": [
        "Ongeveer de helft",
        "Ongeveer 20 procent",
        "Bijna niemand"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Ongeveer de helft doet dat soms.",
        "ru": "Примерно половина делает это иногда.",
        "uk": "Приблизно половина робить це іноді.",
        "en": "About half do so occasionally."
      }
    },
    {
      "type": "choice",
      "prompt": "Waarom koopt een geïnterviewd kind liever geen gebruikte kleding?",
      "options": [
        "Het is te duur",
        "Het lijkt een beetje vies",
        "Er zijn geen winkels"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Het kind vindt het idee niet zo schoon.",
        "ru": "Ребёнку такая одежда кажется немного грязной.",
        "uk": "Дитині такий одяг здається трохи брудним.",
        "en": "The child thinks it seems a bit dirty."
      }
    },
    {
      "type": "choice",
      "prompt": "Waarom hoopt Jenny dat meer mensen tweedehands kiezen?",
      "options": [
        "Om meer nieuwe kleding te maken",
        "Om de winkel groter te maken",
        "Om minder te verspillen"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Ze vindt verspilling slecht voor de natuur.",
        "ru": "Она считает расточительство вредным для природы.",
        "uk": "Вона вважає марнотратство шкідливим для природи.",
        "en": "She thinks waste is bad for nature."
      }
    }
  ],
  "review": [
    {
      "type": "choice",
      "prompt": "Wat betekent 'tweedehands'?",
      "options": [
        "al eerder gebruikt",
        "naar binnen komen; aankomen",
        "belangrijk zijn, verschil maken"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "tweedehands: al eerder gebruikt.",
        "ru": "tweedehands — подержанный.",
        "uk": "tweedehands — вживаний.",
        "en": "tweedehands — second-hand."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'het kledingstuk'?",
      "options": [
        "met veel werk of mensen",
        "minder duur",
        "één ding dat je draagt"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "het kledingstuk: één ding dat je draagt.",
        "ru": "het kledingstuk — предмет одежды.",
        "uk": "het kledingstuk — предмет одягу.",
        "en": "het kledingstuk — item of clothing."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'de kledingwinkel'?",
      "options": [
        "soms",
        "winkel waar je kleding koopt",
        "niet nieuw"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "de kledingwinkel: winkel waar je kleding koopt.",
        "ru": "de kledingwinkel — магазин одежды.",
        "uk": "de kledingwinkel — магазин одягу.",
        "en": "de kledingwinkel — clothing shop."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: samen met iemand helpen.",
      "answers": [
        "meehelpen",
        "meehelpen"
      ],
      "explanation": {
        "nl": "meehelpen: samen met iemand helpen.",
        "ru": "meehelpen — помогать.",
        "uk": "meehelpen — допомагати.",
        "en": "meehelpen — help out."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: vaak, met tussenpozen.",
      "answers": [
        "regelmatig",
        "regelmatig"
      ],
      "explanation": {
        "nl": "regelmatig: vaak, met tussenpozen.",
        "ru": "regelmatig — регулярно.",
        "uk": "regelmatig — регулярно.",
        "en": "regelmatig — regularly."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'weghangen'?",
      "options": [
        "een voorkeur geven aan",
        "iets op een hanger of plek hangen",
        "het bedrag dat je betaalt"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "weghangen: iets op een hanger of plek hangen.",
        "ru": "weghangen — развешивать.",
        "uk": "weghangen — розвішувати.",
        "en": "weghangen — hang up."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'rondkijken'?",
      "options": [
        "kijken wat er allemaal is",
        "belangrijk zijn, verschil maken",
        "niet noodzakelijk"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "rondkijken: kijken wat er allemaal is.",
        "ru": "rondkijken — осматриваться.",
        "uk": "rondkijken — роздивлятися.",
        "en": "rondkijken — look around."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'binnenkomen'?",
      "options": [
        "minder duur",
        "al eerder gebruikt",
        "naar binnen komen; aankomen"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "binnenkomen: naar binnen komen; aankomen.",
        "ru": "binnenkomen — поступать, входить.",
        "uk": "binnenkomen — надходити, входити.",
        "en": "binnenkomen — come in, arrive."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: met veel werk of mensen.",
      "answers": [
        "druk",
        "druk"
      ],
      "explanation": {
        "nl": "druk: met veel werk of mensen.",
        "ru": "druk — оживлённый, загруженный.",
        "uk": "druk — людний, зайнятий.",
        "en": "druk — busy."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: niet nieuw.",
      "answers": [
        "gebruikt",
        "gebruikt"
      ],
      "explanation": {
        "nl": "gebruikt: niet nieuw.",
        "ru": "gebruikt — бывший в употреблении.",
        "uk": "gebruikt — вживаний.",
        "en": "gebruikt — used."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'recyclen'?",
      "options": [
        "jammer; verspilling",
        "samen met iemand helpen",
        "materiaal opnieuw gebruiken"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "recyclen: materiaal opnieuw gebruiken.",
        "ru": "recyclen — перерабатывать.",
        "uk": "recyclen — переробляти.",
        "en": "recyclen — recycle."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'een nieuw leven geven'?",
      "options": [
        "vaak, met tussenpozen",
        "iets opnieuw nuttig maken",
        "een voorkeur geven aan"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "een nieuw leven geven: iets opnieuw nuttig maken.",
        "ru": "een nieuw leven geven — дать новую жизнь.",
        "uk": "een nieuw leven geven — дати нове життя.",
        "en": "een nieuw leven geven — give a new life."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'de prijs'?",
      "options": [
        "het bedrag dat je betaalt",
        "niet noodzakelijk",
        "iets op een hanger of plek hangen"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "de prijs: het bedrag dat je betaalt.",
        "ru": "de prijs — цена.",
        "uk": "de prijs — ціна.",
        "en": "de prijs — price."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: belangrijk zijn, verschil maken.",
      "answers": [
        "uitmaken",
        "uitmaken"
      ],
      "explanation": {
        "nl": "uitmaken: belangrijk zijn, verschil maken.",
        "ru": "uitmaken — иметь значение.",
        "uk": "uitmaken — мати значення.",
        "en": "uitmaken — matter."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: minder duur.",
      "answers": [
        "goedkoper",
        "goedkoper"
      ],
      "explanation": {
        "nl": "goedkoper: minder duur.",
        "ru": "goedkoper — дешевле.",
        "uk": "goedkoper — дешевше.",
        "en": "goedkoper — cheaper."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'af en toe'?",
      "options": [
        "soms",
        "winkel waar je kleding koopt",
        "met veel werk of mensen"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "af en toe: soms.",
        "ru": "af en toe — время от времени.",
        "uk": "af en toe — час від часу.",
        "en": "af en toe — occasionally."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'het milieu'?",
      "options": [
        "samen met iemand helpen",
        "niet nieuw",
        "de natuurlijke omgeving"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "het milieu: de natuurlijke omgeving.",
        "ru": "het milieu — окружающая среда.",
        "uk": "het milieu — довкілля.",
        "en": "het milieu — environment."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'zonde'?",
      "options": [
        "materiaal opnieuw gebruiken",
        "jammer; verspilling",
        "vaak, met tussenpozen"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "zonde: jammer; verspilling.",
        "ru": "zonde — жалко, расточительно.",
        "uk": "zonde — шкода.",
        "en": "zonde — a waste."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: een voorkeur geven aan.",
      "answers": [
        "kiezen voor",
        "kiezen voor"
      ],
      "explanation": {
        "nl": "kiezen voor: een voorkeur geven aan.",
        "ru": "kiezen voor — выбирать.",
        "uk": "kiezen voor — обирати.",
        "en": "kiezen voor — choose."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: niet noodzakelijk.",
      "answers": [
        "niet per se",
        "niet per se"
      ],
      "explanation": {
        "nl": "niet per se: niet noodzakelijk.",
        "ru": "niet per se — не обязательно.",
        "uk": "niet per se — не обов’язково.",
        "en": "niet per se — not necessarily."
      }
    }
  ],
  "grammarExercises": [
    {
      "type": "choice",
      "prompt": "Deze jas is ___ dan die jas.",
      "options": [
        "goedkoop",
        "goedkoper",
        "goedkoopst"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Na een vergelijking met dan gebruik je goedkoper.",
        "ru": "При сравнении с dan используется goedkoper.",
        "uk": "При порівнянні з dan вживаємо goedkoper.",
        "en": "Use goedkoper in this comparison with dan."
      }
    },
    {
      "type": "choice",
      "prompt": "Ik koop hier kleding, ___ de prijzen zijn laag.",
      "options": [
        "omdat",
        "maar",
        "want"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Na want blijft de gewone woordvolgorde.",
        "ru": "После want обычный порядок слов.",
        "uk": "Після want звичайний порядок слів.",
        "en": "After want, normal word order remains."
      }
    },
    {
      "type": "choice",
      "prompt": "Ik kom hier omdat ___.",
      "options": [
        "de kleding goedkoop is",
        "is de kleding goedkoop",
        "de kleding is goedkoop"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Na omdat staat het werkwoord achteraan.",
        "ru": "После omdat глагол стоит в конце.",
        "uk": "Після omdat дієслово стоїть у кінці.",
        "en": "After omdat, the verb goes at the end."
      }
    },
    {
      "type": "choice",
      "prompt": "Jenny ___ in de winkel ___.",
      "options": [
        "mee / helpt",
        "helpt / mee",
        "helpen / mee"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Meehelpen is scheidbaar.",
        "ru": "Meehelpen — разделяемый глагол.",
        "uk": "Meehelpen — відокремлюване дієслово.",
        "en": "Meehelpen is separable."
      }
    },
    {
      "type": "choice",
      "prompt": "Ik ___ even ___ in de winkel.",
      "options": [
        "rond / kijk",
        "kijken / rond",
        "kijk / rond"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Rondkijken wordt kijk ... rond.",
        "ru": "Rondkijken разделяется.",
        "uk": "Rondkijken відокремлюється.",
        "en": "Rondkijken splits into kijk ... rond."
      }
    },
    {
      "type": "choice",
      "prompt": "Af en toe betekent ___.",
      "options": [
        "soms",
        "altijd",
        "nooit"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Af en toe is hetzelfde als soms.",
        "ru": "Af en toe означает иногда.",
        "uk": "Af en toe означає іноді.",
        "en": "Af en toe means sometimes."
      }
    },
    {
      "type": "input",
      "prompt": "Vul de vergrotende trap in: Deze broek is ___ (duur) dan mijn oude broek.",
      "answers": [
        "duurder"
      ],
      "explanation": {
        "nl": "Duur wordt duurder.",
        "ru": "Сравнительная степень — duurder.",
        "uk": "Вищий ступінь — duurder.",
        "en": "Duur becomes duurder."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: De spullen komen vandaag ___ (binnenkomen).",
      "answers": [
        "binnen"
      ],
      "explanation": {
        "nl": "Binnenkomen is scheidbaar.",
        "ru": "Binnenkomen — разделяемый глагол.",
        "uk": "Binnenkomen — відокремлюване дієслово.",
        "en": "Binnenkomen is separable."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Ik koop tweedehands omdat het goed voor het milieu ___ (zijn).",
      "answers": [
        "is"
      ],
      "explanation": {
        "nl": "Het werkwoord staat aan het einde.",
        "ru": "Глагол стоит в конце.",
        "uk": "Дієслово стоїть у кінці.",
        "en": "The verb goes at the end."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Ik koop ___ (goed) kleding dan vroeger. Gebruik de vergrotende trap.",
      "answers": [
        "betere"
      ],
      "explanation": {
        "nl": "Goed wordt beter; voor kleding: betere.",
        "ru": "Goed → beter; перед kleding: betere.",
        "uk": "Goed → beter; перед kleding: betere.",
        "en": "Goed becomes beter; before kleding: betere."
      }
    }
  ],
  "sentences": [
    {
      "type": "model",
      "prompt": "Maak een zin: Jenny / meehelpen / in de winkel",
      "answers": [
        "Jenny helpt mee in de winkel."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Vergelijk twee jassen met goedkoper.",
      "answers": [
        "Deze jas is goedkoper dan die jas."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Leg uit waarom je tweedehands koopt. Gebruik omdat.",
      "answers": [
        "Ik koop tweedehands omdat ik geld wil besparen."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Maak een zin met want over nieuwe kleding.",
      "answers": [
        "Ik koop deze jas, want hij is mooi."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Maak een zin met af en toe.",
      "answers": [
        "Ik koop af en toe tweedehands kleding."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Gebruik rondkijken in een zin.",
      "answers": [
        "Ik kijk graag rond in een kledingwinkel."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Maak een zin met niet per se.",
      "answers": [
        "Tweedehands kleding is niet per se vies."
      ],
      "explanation": {
        "nl": "Vergelijk je antwoord met het voorbeeld.",
        "ru": "Сравни ответ с примером.",
        "uk": "Порівняй відповідь із прикладом.",
        "en": "Compare your answer with the example."
      }
    }
  ],
  "repeat": [],
  "discussion": [
    "Zou jij in de winkel van Jenny willen werken? Waarom?",
    "Wat zijn twee voordelen van tweedehands kleding?",
    "Wat zijn mogelijke nadelen?",
    "Koop je liever online of in een winkel? Waarom?",
    "Je hebt 30 euro nodig voor kleding. Wat zou je kopen?",
    "Hoe kun je oude kleding een nieuw leven geven?",
    "Je vriend vindt tweedehands kleding vies. Wat zeg je?",
    "Schrijf een kort bericht aan een vriend over een tweedehandswinkel die je wilt bezoeken."
  ],
  "transcriptAllowed": false,
  "transcriptSummary": "0:00–0:32 — In de kledingwinkel van Jenny's ouders is kleding voor mannen, vrouwen en kinderen te vinden. Jenny is twaalf jaar en helpt regelmatig mee. Ze hangt kleding weg, kijkt soms rond voor zichzelf en houdt zich vooral bezig met het schrijven en bevestigen van kaartjes. Ze vindt het werk leuk. Steeds meer klanten brengen of kopen kleding, waardoor het soms erg druk is.\n\n0:32–0:52 — Jenny's vader schat dat hij en zijn collega's op zeer drukke dagen een paar duizend kledingstukken te zien krijgen. Het gezin is blij dat het aantal tweedehandswinkels groeit. Daardoor wordt het steeds gewoner om gebruikte kleding te dragen, ook voor kinderen.\n\n0:52–1:15 — Een klant komt graag terug omdat kleding opnieuw gebruikt kan worden. Ook de prijs speelt een rol: met minder dure kleding kun je meer kopen. Naast fysieke winkels zijn websites voor tweedehandsverkoop populair. Kinderen dragen soms ook kleding die eerst van hun oudere broer of zus was.\n\n1:15–1:32 — Het Jeugdjournaal vroeg kinderen naar hun koop- en draaggewoontes. Ongeveer de helft draagt af en toe tweedehands kleding, ongeveer twintig procent doet dat heel vaak en ongeveer een derde doet het nooit. Dit zijn de afgeronde resultaten van de peiling in de reportage.\n\n1:32–1:55 — De kinderen hebben verschillende meningen. Een kind vindt gebruikte kleding een beetje vies. Een ander koopt zowel nieuwe als gebruikte kleding en begrijpt dat hergebruik beter kan zijn voor het milieu, maar vindt nieuwe kleding ook fijn. Jenny koopt zelf soms iets nieuws. Ze vindt dat iedereen zelf mag kiezen, maar vindt verspilling slecht voor de natuur. Daarom hoopt ze dat meer mensen tweedehands kiezen.\n\n1:55–2:14 — Jenny vertelt dat sommige klanten enthousiast zijn over de verschillende kledingstukken en de lage prijzen. Ze legt ook uit dat de kleding gewassen is. Tweedehands kleding hoeft dus niet vies te zijn."
});

VIDEO_LESSONS.push({
  "id": "dag-op-het-kinderdagverblijf",
  "published": true,
  "level": "A2",
  "topic": "work",
  "grammar": [
    "present",
    "past",
    "order",
    "separable",
    "other"
  ],
  "minutes": 50,
  "start": 0,
  "end": 130,
  "youtube": "Tp01e9EclSM",
  "title": "Een dag op het kinderdagverblijf",
  "description": {
    "nl": "Leer praten over de dagindeling, kinderopvang en contact met ouders.",
    "ru": "Учитесь говорить о распорядке дня, детском саде и общении с родителями.",
    "uk": "Навчіться говорити про розпорядок дня, дитячий садок і спілкування з батьками.",
    "en": "Learn to discuss daily routines, childcare and contact with parents."
  },
  "publisher": "Ludens Kinderopvang",
  "sourceUrl": "https://youtu.be/Tp01e9EclSM",
  "background": {
    "nl": "Roosmarijn vertelt hoe een gewone dag bij Ludens verloopt. Denk na over wat jonge kinderen overdag nodig hebben.",
    "ru": "Розмарейн рассказывает о типичном дне в Ludens. Подумайте, что нужно маленьким детям в течение дня.",
    "uk": "Розмарейн розповідає про типовий день у Ludens. Подумайте, що потрібно малим дітям протягом дня.",
    "en": "Roosmarijn describes a typical day at Ludens. Think about what young children need during the day."
  },
  "warmup": [
    "Ben je ooit in een kinderdagverblijf geweest?",
    "Wat doen jonge kinderen graag?",
    "Hoe ziet jouw ochtend eruit?",
    "Wat vind je belangrijk bij de zorg voor kinderen?",
    "Zou je graag met kinderen werken?"
  ],
  "vocabulary": [
    {
      "term": "het kinderdagverblijf",
      "meanings": {
        "nl": "opvang voor jonge kinderen",
        "ru": "детский сад",
        "uk": "дитячий садок",
        "en": "daycare centre"
      },
      "example": "Mijn kind gaat naar het kinderdagverblijf."
    },
    {
      "term": "de pedagogisch medewerker",
      "meanings": {
        "nl": "iemand die kinderen begeleidt",
        "ru": "воспитатель",
        "uk": "вихователь",
        "en": "childcare worker"
      },
      "example": "De pedagogisch medewerker helpt de kinderen."
    },
    {
      "term": "afscheid nemen",
      "meanings": {
        "nl": "dag zeggen voordat je weggaat",
        "ru": "прощаться",
        "uk": "прощатися",
        "en": "say goodbye"
      },
      "example": "We nemen afscheid van papa."
    },
    {
      "term": "zwaaien",
      "meanings": {
        "nl": "met je hand groeten",
        "ru": "махать рукой",
        "uk": "махати рукою",
        "en": "wave"
      },
      "example": "Het kind zwaait naar mama."
    },
    {
      "term": "de speelhoek",
      "meanings": {
        "nl": "plek in een kamer om te spelen",
        "ru": "игровой уголок",
        "uk": "ігровий куточок",
        "en": "play corner"
      },
      "example": "De kinderen zitten in de speelhoek."
    },
    {
      "term": "de activiteit",
      "meanings": {
        "nl": "iets wat je doet",
        "ru": "занятие",
        "uk": "заняття",
        "en": "activity"
      },
      "example": "We doen samen een activiteit."
    },
    {
      "term": "het materiaal",
      "meanings": {
        "nl": "spullen waarmee je iets kunt doen",
        "ru": "материал",
        "uk": "матеріал",
        "en": "material"
      },
      "example": "De kinderen kiezen zelf materiaal."
    },
    {
      "term": "klauteren",
      "meanings": {
        "nl": "met handen en voeten klimmen",
        "ru": "карабкаться",
        "uk": "видиратися",
        "en": "clamber"
      },
      "example": "Buiten kunnen de kinderen klauteren."
    },
    {
      "term": "de boterham",
      "meanings": {
        "nl": "een snee brood",
        "ru": "ломтик хлеба, бутерброд",
        "uk": "скибка хліба, бутерброд",
        "en": "slice of bread"
      },
      "example": "Ik eet een boterham."
    },
    {
      "term": "smeren",
      "meanings": {
        "nl": "iets op brood aanbrengen",
        "ru": "намазывать",
        "uk": "намазувати",
        "en": "spread"
      },
      "example": "Zij smeert boter op haar brood."
    },
    {
      "term": "biologisch",
      "meanings": {
        "nl": "geproduceerd volgens biologische regels",
        "ru": "органический",
        "uk": "органічний",
        "en": "organic"
      },
      "example": "We kopen biologisch eten."
    },
    {
      "term": "de knuffel",
      "meanings": {
        "nl": "iemand met je armen vasthouden; ook een zacht speelgoed",
        "ru": "объятие; мягкая игрушка",
        "uk": "обійми; м’яка іграшка",
        "en": "hug; cuddly toy"
      },
      "example": "Het kind krijgt een knuffel."
    },
    {
      "term": "wakker worden",
      "meanings": {
        "nl": "stoppen met slapen",
        "ru": "просыпаться",
        "uk": "прокидатися",
        "en": "wake up"
      },
      "example": "Hij wordt rustig wakker."
    },
    {
      "term": "aankleden",
      "meanings": {
        "nl": "kleren aandoen",
        "ru": "одевать, одеваться",
        "uk": "одягати, одягатися",
        "en": "get dressed, dress someone"
      },
      "example": "Het kind kleedt zich aan."
    },
    {
      "term": "de rauwkost",
      "meanings": {
        "nl": "groente die je niet kookt",
        "ru": "сырые овощи",
        "uk": "сирі овочі",
        "en": "raw vegetables"
      },
      "example": "We eten rauwkost."
    },
    {
      "term": "ophalen",
      "meanings": {
        "nl": "iemand ergens komen halen",
        "ru": "забирать",
        "uk": "забирати",
        "en": "pick up"
      },
      "example": "Papa haalt zijn kind op."
    },
    {
      "term": "ontdekken",
      "meanings": {
        "nl": "iets nieuws leren kennen",
        "ru": "открывать для себя",
        "uk": "відкривати для себе",
        "en": "discover"
      },
      "example": "Het kind ontdekt iets nieuws."
    },
    {
      "term": "verdrietig",
      "meanings": {
        "nl": "niet blij, met verdriet",
        "ru": "грустный",
        "uk": "сумний",
        "en": "sad"
      },
      "example": "Het meisje is verdrietig."
    },
    {
      "term": "aan tafel gaan",
      "meanings": {
        "nl": "bij de tafel gaan zitten om te eten",
        "ru": "садиться за стол",
        "uk": "сідати за стіл",
        "en": "sit down at the table"
      },
      "example": "Om twaalf uur gaan we aan tafel."
    },
    {
      "term": "de opvang",
      "meanings": {
        "nl": "zorg voor kinderen als ouders er niet zijn",
        "ru": "присмотр за детьми",
        "uk": "догляд за дітьми",
        "en": "childcare"
      },
      "example": "De opvang is vandaag open."
    }
  ],
  "questions": [
    {
      "type": "choice",
      "prompt": "Hoe laat gaat het kinderdagverblijf open?",
      "options": [
        "Om acht uur",
        "Om half acht",
        "Om half negen"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "De deur gaat om 7:30 open.",
        "ru": "Детский сад открывается в 7:30.",
        "uk": "Садок відкривається о 7:30.",
        "en": "The centre opens at 7:30."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat vertellen ouders bij aankomst?",
      "options": [
        "Wat belangrijk is voor de medewerkers om te weten",
        "Wat andere ouders verdienen",
        "Welke boodschappen ze nodig hebben"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Ouders delen belangrijke informatie over hun kind.",
        "ru": "Родители сообщают важную информацию о ребёнке.",
        "uk": "Батьки повідомляють важливу інформацію про дитину.",
        "en": "Parents share important information about their child."
      }
    },
    {
      "type": "choice",
      "prompt": "Wie kiest waarmee de kinderen spelen?",
      "options": [
        "Alleen de ouders",
        "De directeur",
        "De kinderen zelf"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "De kinderen mogen zelf kiezen.",
        "ru": "Дети могут выбирать сами.",
        "uk": "Діти можуть обирати самі.",
        "en": "The children can choose for themselves."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat kunnen kinderen buiten doen?",
      "options": [
        "Rennen, fietsen en klauteren",
        "Televisiekijken",
        "Slapen"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Buiten kunnen ze actief bewegen.",
        "ru": "На улице они могут бегать, кататься и лазать.",
        "uk": "Надворі вони можуть бігати, їздити й лазити.",
        "en": "They can run, cycle and climb outside."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat mogen kinderen tijdens de lunch zelf doen als ze het al kunnen?",
      "options": [
        "Thee koken",
        "Hun boterham smeren",
        "De tafel repareren"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Ze mogen zelf hun brood klaarmaken.",
        "ru": "Они могут сами приготовить бутерброд.",
        "uk": "Вони можуть самі приготувати бутерброд.",
        "en": "They may prepare their own bread."
      }
    },
    {
      "type": "choice",
      "prompt": "Welk eten staat er volgens Ludens op tafel?",
      "options": [
        "Alleen snoep",
        "Alleen warm eten",
        "Biologisch eten"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Ludens kiest voor biologisch eten.",
        "ru": "Ludens выбирает органические продукты.",
        "uk": "Ludens обирає органічні продукти.",
        "en": "Ludens chooses organic food."
      }
    },
    {
      "type": "choice",
      "prompt": "Waar slapen de kinderen?",
      "options": [
        "In hun eigen bed",
        "Allemaal in één bed",
        "Op een stoel"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Ieder kind heeft een eigen bed.",
        "ru": "У каждого ребёнка своя кровать.",
        "uk": "У кожної дитини своє ліжко.",
        "en": "Each child has their own bed."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat doen kinderen die geen middagslaapje meer nodig hebben?",
      "options": [
        "Ze gaan naar huis",
        "Ze spelen samen op de groep",
        "Ze wachten buiten"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Ze blijven op de groep spelen.",
        "ru": "Они продолжают играть в группе.",
        "uk": "Вони продовжують гратися в групі.",
        "en": "They continue playing in the group."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat krijgen de kinderen later op de middag?",
      "options": [
        "Melk en koekjes",
        "Soep en brood",
        "Water of thee en rauwkost"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Ze drinken water of thee en eten rauwe groenten.",
        "ru": "Они пьют воду или чай и едят сырые овощи.",
        "uk": "Вони п’ють воду або чай та їдять сирі овочі.",
        "en": "They drink water or tea and eat raw vegetables."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat vertellen medewerkers als ouders hun kind ophalen?",
      "options": [
        "Hoe het kind heeft gespeeld en zich voelde",
        "Alleen hoe laat de opvang sluit",
        "Alleen wat het kind aanhad"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Ze bespreken activiteiten, ontdekkingen en gevoelens.",
        "ru": "Они рассказывают о занятиях, открытиях и эмоциях.",
        "uk": "Вони розповідають про заняття, відкриття та почуття.",
        "en": "They discuss activities, discoveries and feelings."
      }
    }
  ],
  "review": [
    {
      "type": "choice",
      "prompt": "Wat betekent 'het kinderdagverblijf'?",
      "options": [
        "opvang voor jonge kinderen",
        "met handen en voeten klimmen",
        "kleren aandoen"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "het kinderdagverblijf: opvang voor jonge kinderen.",
        "ru": "het kinderdagverblijf — детский сад.",
        "uk": "het kinderdagverblijf — дитячий садок.",
        "en": "het kinderdagverblijf — daycare centre."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'de pedagogisch medewerker'?",
      "options": [
        "een snee brood",
        "groente die je niet kookt",
        "iemand die kinderen begeleidt"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "de pedagogisch medewerker: iemand die kinderen begeleidt.",
        "ru": "de pedagogisch medewerker — воспитатель.",
        "uk": "de pedagogisch medewerker — вихователь.",
        "en": "de pedagogisch medewerker — childcare worker."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'afscheid nemen'?",
      "options": [
        "iemand ergens komen halen",
        "dag zeggen voordat je weggaat",
        "iets op brood aanbrengen"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "afscheid nemen: dag zeggen voordat je weggaat.",
        "ru": "afscheid nemen — прощаться.",
        "uk": "afscheid nemen — прощатися.",
        "en": "afscheid nemen — say goodbye."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: met je hand groeten.",
      "answers": [
        "zwaaien",
        "zwaaien"
      ],
      "explanation": {
        "nl": "zwaaien: met je hand groeten.",
        "ru": "zwaaien — махать рукой.",
        "uk": "zwaaien — махати рукою.",
        "en": "zwaaien — wave."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: plek in een kamer om te spelen.",
      "answers": [
        "de speelhoek",
        "speelhoek"
      ],
      "explanation": {
        "nl": "de speelhoek: plek in een kamer om te spelen.",
        "ru": "de speelhoek — игровой уголок.",
        "uk": "de speelhoek — ігровий куточок.",
        "en": "de speelhoek — play corner."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'de activiteit'?",
      "options": [
        "bij de tafel gaan zitten om te eten",
        "iets wat je doet",
        "stoppen met slapen"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "de activiteit: iets wat je doet.",
        "ru": "de activiteit — занятие.",
        "uk": "de activiteit — заняття.",
        "en": "de activiteit — activity."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'het materiaal'?",
      "options": [
        "spullen waarmee je iets kunt doen",
        "kleren aandoen",
        "zorg voor kinderen als ouders er niet zijn"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "het materiaal: spullen waarmee je iets kunt doen.",
        "ru": "het materiaal — материал.",
        "uk": "het materiaal — матеріал.",
        "en": "het materiaal — material."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'klauteren'?",
      "options": [
        "groente die je niet kookt",
        "opvang voor jonge kinderen",
        "met handen en voeten klimmen"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "klauteren: met handen en voeten klimmen.",
        "ru": "klauteren — карабкаться.",
        "uk": "klauteren — видиратися.",
        "en": "klauteren — clamber."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: een snee brood.",
      "answers": [
        "de boterham",
        "boterham"
      ],
      "explanation": {
        "nl": "de boterham: een snee brood.",
        "ru": "de boterham — ломтик хлеба, бутерброд.",
        "uk": "de boterham — скибка хліба, бутерброд.",
        "en": "de boterham — slice of bread."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: iets op brood aanbrengen.",
      "answers": [
        "smeren",
        "smeren"
      ],
      "explanation": {
        "nl": "smeren: iets op brood aanbrengen.",
        "ru": "smeren — намазывать.",
        "uk": "smeren — намазувати.",
        "en": "smeren — spread."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'biologisch'?",
      "options": [
        "niet blij, met verdriet",
        "met je hand groeten",
        "geproduceerd volgens biologische regels"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "biologisch: geproduceerd volgens biologische regels.",
        "ru": "biologisch — органический.",
        "uk": "biologisch — органічний.",
        "en": "biologisch — organic."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'de knuffel'?",
      "options": [
        "plek in een kamer om te spelen",
        "iemand met je armen vasthouden; ook een zacht speelgoed",
        "bij de tafel gaan zitten om te eten"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "de knuffel: iemand met je armen vasthouden; ook een zacht speelgoed.",
        "ru": "de knuffel — объятие; мягкая игрушка.",
        "uk": "de knuffel — обійми; м’яка іграшка.",
        "en": "de knuffel — hug; cuddly toy."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'wakker worden'?",
      "options": [
        "stoppen met slapen",
        "zorg voor kinderen als ouders er niet zijn",
        "iets wat je doet"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "wakker worden: stoppen met slapen.",
        "ru": "wakker worden — просыпаться.",
        "uk": "wakker worden — прокидатися.",
        "en": "wakker worden — wake up."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: kleren aandoen.",
      "answers": [
        "aankleden",
        "aankleden"
      ],
      "explanation": {
        "nl": "aankleden: kleren aandoen.",
        "ru": "aankleden — одевать, одеваться.",
        "uk": "aankleden — одягати, одягатися.",
        "en": "aankleden — get dressed, dress someone."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: groente die je niet kookt.",
      "answers": [
        "de rauwkost",
        "rauwkost"
      ],
      "explanation": {
        "nl": "de rauwkost: groente die je niet kookt.",
        "ru": "de rauwkost — сырые овощи.",
        "uk": "de rauwkost — сирі овочі.",
        "en": "de rauwkost — raw vegetables."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'ophalen'?",
      "options": [
        "iemand ergens komen halen",
        "dag zeggen voordat je weggaat",
        "een snee brood"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "ophalen: iemand ergens komen halen.",
        "ru": "ophalen — забирать.",
        "uk": "ophalen — забирати.",
        "en": "ophalen — pick up."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'ontdekken'?",
      "options": [
        "met je hand groeten",
        "iets op brood aanbrengen",
        "iets nieuws leren kennen"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "ontdekken: iets nieuws leren kennen.",
        "ru": "ontdekken — открывать для себя.",
        "uk": "ontdekken — відкривати для себе.",
        "en": "ontdekken — discover."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'verdrietig'?",
      "options": [
        "geproduceerd volgens biologische regels",
        "niet blij, met verdriet",
        "plek in een kamer om te spelen"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "verdrietig: niet blij, met verdriet.",
        "ru": "verdrietig — грустный.",
        "uk": "verdrietig — сумний.",
        "en": "verdrietig — sad."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: bij de tafel gaan zitten om te eten.",
      "answers": [
        "aan tafel gaan",
        "aan tafel gaan"
      ],
      "explanation": {
        "nl": "aan tafel gaan: bij de tafel gaan zitten om te eten.",
        "ru": "aan tafel gaan — садиться за стол.",
        "uk": "aan tafel gaan — сідати за стіл.",
        "en": "aan tafel gaan — sit down at the table."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: zorg voor kinderen als ouders er niet zijn.",
      "answers": [
        "de opvang",
        "opvang"
      ],
      "explanation": {
        "nl": "de opvang: zorg voor kinderen als ouders er niet zijn.",
        "ru": "de opvang — присмотр за детьми.",
        "uk": "de opvang — догляд за дітьми.",
        "en": "de opvang — childcare."
      }
    }
  ],
  "grammarExercises": [
    {
      "type": "choice",
      "prompt": "De ouders ___ hun kind om vijf uur ___.",
      "options": [
        "halen / op",
        "op / halen",
        "haalt / op"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Ophalen is scheidbaar.",
        "ru": "Ophalen — разделяемый глагол.",
        "uk": "Ophalen — відокремлюване дієслово.",
        "en": "Ophalen is separable."
      }
    },
    {
      "type": "choice",
      "prompt": "Na het slapen ___ de kinderen zich aan.",
      "options": [
        "de kinderen kleden",
        "kleden",
        "kleedt"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Na een tijdsbepaling komt de persoonsvorm.",
        "ru": "После обстоятельства времени идёт глагол.",
        "uk": "Після обставини часу йде дієслово.",
        "en": "After a time phrase comes the finite verb."
      }
    },
    {
      "type": "choice",
      "prompt": "Als alle kinderen binnen zijn, ___",
      "options": [
        "we beginnen de dag.",
        "de dag we beginnen.",
        "beginnen we de dag."
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Na de bijzin volgt de persoonsvorm.",
        "ru": "После придаточного предложения идёт глагол.",
        "uk": "Після підрядного речення йде дієслово.",
        "en": "The finite verb follows the subordinate clause."
      }
    },
    {
      "type": "choice",
      "prompt": "Gisteren ___ het kind buiten gespeeld.",
      "options": [
        "heeft",
        "is",
        "hebben"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Spelen krijgt hebben in het perfectum.",
        "ru": "Spelen образует перфект с hebben.",
        "uk": "Spelen утворює перфект із hebben.",
        "en": "Spelen takes hebben in the perfect tense."
      }
    },
    {
      "type": "choice",
      "prompt": "Het kind was moe, ___ het had slecht geslapen.",
      "options": [
        "omdat",
        "want",
        "daarna"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Na want blijft de gewone woordvolgorde.",
        "ru": "После want обычный порядок слов.",
        "uk": "Після want звичайний порядок слів.",
        "en": "After want, normal word order remains."
      }
    },
    {
      "type": "choice",
      "prompt": "Het kind heeft honger. ___ gaan we aan tafel.",
      "options": [
        "Want",
        "Omdat",
        "Daarom"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Daarom geeft een gevolg aan.",
        "ru": "Daarom указывает на следствие.",
        "uk": "Daarom вказує на наслідок.",
        "en": "Daarom introduces a consequence."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Papa heeft zijn kind ___ (ophalen).",
      "answers": [
        "opgehaald"
      ],
      "explanation": {
        "nl": "Ophalen wordt opgehaald.",
        "ru": "Причастие — opgehaald.",
        "uk": "Дієприкметник — opgehaald.",
        "en": "The past participle is opgehaald."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Het kind ___ gisteren verdrietig. (zijn, imperfectum)",
      "answers": [
        "was"
      ],
      "explanation": {
        "nl": "Zijn wordt was in het enkelvoud.",
        "ru": "Прошедшее время zijn — was.",
        "uk": "Минулий час zijn — was.",
        "en": "The singular past of zijn is was."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: De kinderen zijn rustig wakker ___. (worden)",
      "answers": [
        "geworden"
      ],
      "explanation": {
        "nl": "Wakker worden krijgt zijn en geworden.",
        "ru": "Wakker worden образует перфект с zijn и geworden.",
        "uk": "Wakker worden утворює перфект із zijn та geworden.",
        "en": "Wakker worden takes zijn and geworden."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Eerst eten we, daarna ___ we buiten. (spelen)",
      "answers": [
        "spelen"
      ],
      "explanation": {
        "nl": "Na daarna komt de persoonsvorm.",
        "ru": "После daarna идёт глагол.",
        "uk": "Після daarna йде дієслово.",
        "en": "After daarna comes the finite verb."
      }
    }
  ],
  "sentences": [
    {
      "type": "model",
      "prompt": "Maak een zin met afscheid nemen.",
      "answers": [
        "Het kind neemt afscheid van zijn moeder."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Maak een zin: ouders / hun kind / ophalen.",
      "answers": [
        "De ouders halen hun kind op."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Vertel in het perfectum wat een kind buiten deed.",
      "answers": [
        "Het kind heeft buiten gefietst."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Gebruik eerst en daarna.",
      "answers": [
        "Eerst eten we en daarna gaan we spelen."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Leg uit waarom een kind slaapt. Gebruik want.",
      "answers": [
        "Het kind gaat slapen, want het is moe."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Maak een zin die begint met Als het kind wakker is.",
      "answers": [
        "Als het kind wakker is, gaat het spelen."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Vertel hoe een kind zich gisteren voelde.",
      "answers": [
        "Het kind was gisteren blij."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    }
  ],
  "repeat": [],
  "discussion": [
    "Je bent ouder. Welke informatie geef je bij het brengen van je kind?",
    "Je werkt in de opvang. Hoe help je een kind dat verdrietig is bij het afscheid?",
    "Welke activiteit zou jij met kinderen doen? Waarom?",
    "Wat zou je kinderen tijdens de lunch laten eten?",
    "Speel een gesprek tussen een ouder en een medewerker bij het ophalen.",
    "Vertel in vijf zinnen hoe een dag in de opvang verloopt.",
    "Welke eigenschappen zijn belangrijk voor een pedagogisch medewerker?",
    "Schrijf een kort bericht aan een ouder over de dag van een kind. Gebruik minstens twee werkwoorden in het perfectum."
  ],
  "transcriptAllowed": false,
  "transcriptSummary": "0:00–0:37 — Roosmarijn werkt bij Ludens en legt uit wat kinderen gedurende de dag in de opvang doen. Het kinderdagverblijf opent om half acht (7:30). Bij het brengen geven ouders de pedagogisch medewerkers belangrijke informatie over hun kind. Kinderen kunnen meteen in een speelhoek spelen of nog even samen met hun ouder lezen of een spelletje doen. Daarna nemen ze afscheid.\n\n0:37–1:05 — Zodra iedereen er is, begint de groep gezamenlijk aan de dag. Vervolgens kiezen de kinderen zelf waarmee en waar ze willen spelen. De medewerkers volgen hun interesses of organiseren een gezamenlijke activiteit. Ze gebruiken onder andere dozen met materiaal waarmee kinderen op verschillende manieren kunnen spelen. Vaak gaat de groep daarna naar buiten om te rennen, te fietsen en te klauteren.\n\n1:05–1:15 — Aan het begin van de middag lunchen de kinderen samen. Wie al zelfstandig een boterham kan smeren, mag dat zelf doen. Bij Ludens vinden ze gezond eten belangrijk. Daarom serveren ze biologisch eten.\n\n1:15–1:36 — Na de lunch is het tijd voor een middagslaapje. Ieder kind heeft een eigen bed. Kinderen die niet meer hoeven te slapen, blijven samen op de groep spelen. Na het slapen krijgen de andere kinderen tijd om rustig wakker te worden. Ze kleden zich aan en kunnen daarna alleen of met vriendjes spelen.\n\n1:36–1:53 — Later op de middag zitten de kinderen opnieuw aan tafel. Ze krijgen water of thee en rauwkost. Tegen het einde van de middag komen de ouders hun kinderen ophalen. De medewerkers vertellen met wie en waarmee het kind heeft gespeeld en wat het heeft ontdekt. Ook bespreken ze hoe het kind zich voelde: bijvoorbeeld boos, verdrietig of blij, en wat de reden daarvoor was.\n\n1:53–2:10 — De dag eindigt met een afscheid en een knuffel. Roosmarijn verwijst geïnteresseerde ouders naar de website en andere video's van Ludens."
});

VIDEO_LESSONS.push({
  "id": "de-gemeente-leiden",
  "published": true,
  "level": "A2",
  "topic": "society",
  "grammar": [
    "present",
    "past",
    "order",
    "prepositions",
    "articles",
    "separable"
  ],
  "minutes": 50,
  "start": 0,
  "end": 115,
  "youtube": "xTBS6U3hw5k",
  "title": "De gemeente – Paspoort, rijbewijs en geboorte",
  "description": {
    "nl": "Leer praten over documenten en gemeentelijke diensten.",
    "ru": "Учитесь говорить о документах и муниципальных услугах.",
    "uk": "Навчіться говорити про документи й муніципальні послуги.",
    "en": "Learn to discuss documents and municipal services."
  },
  "publisher": "Kleef & Koop",
  "sourceUrl": "https://youtu.be/xTBS6U3hw5k",
  "background": {
    "nl": "Deze video is een historische aankondiging van een verhuizing in 2020. Gebruik de actuele website van je eigen gemeente voor afspraken, adressen en regels.",
    "ru": "Это историческое объявление о переезде в 2020 году. Актуальные адреса, правила и запись проверяйте на сайте своего муниципалитета.",
    "uk": "Це історичне оголошення про переїзд у 2020 році. Актуальні адреси, правила й запис перевіряйте на сайті своєї громади.",
    "en": "This is a historical announcement of a move in 2020. Check your municipality's current website for appointments, addresses and rules."
  },
  "warmup": [
    "In welke gemeente woon je?",
    "Ben je wel eens bij de gemeente geweest?",
    "Welke documenten gebruik je vaak?",
    "Hoe maak je meestal een afspraak?",
    "Hoe kom je bij het gemeentehuis?"
  ],
  "vocabulary": [
    {
      "term": "de gemeente",
      "meanings": {
        "nl": "lokaal bestuur",
        "ru": "муниципалитет",
        "uk": "муніципалітет",
        "en": "municipality"
      },
      "example": "Ik bel de gemeente."
    },
    {
      "term": "het stadskantoor",
      "meanings": {
        "nl": "kantoor van de gemeente",
        "ru": "муниципальный офис",
        "uk": "муніципальний офіс",
        "en": "municipal office"
      },
      "example": "Ik ga naar het stadskantoor."
    },
    {
      "term": "het paspoort",
      "meanings": {
        "nl": "officieel reisdocument",
        "ru": "паспорт",
        "uk": "паспорт",
        "en": "passport"
      },
      "example": "Mijn paspoort is geldig."
    },
    {
      "term": "verlengen",
      "meanings": {
        "nl": "langer geldig maken",
        "ru": "продлевать",
        "uk": "продовжувати",
        "en": "renew, extend"
      },
      "example": "Ik wil mijn paspoort verlengen."
    },
    {
      "term": "het rijbewijs",
      "meanings": {
        "nl": "document waarmee je mag autorijden",
        "ru": "водительские права",
        "uk": "водійське посвідчення",
        "en": "driving licence"
      },
      "example": "Ik haal mijn rijbewijs op."
    },
    {
      "term": "slagen voor",
      "meanings": {
        "nl": "een examen met succes afleggen",
        "ru": "сдать экзамен",
        "uk": "скласти іспит",
        "en": "pass an exam"
      },
      "example": "Zij is geslaagd voor haar rijexamen."
    },
    {
      "term": "ophalen",
      "meanings": {
        "nl": "iets of iemand ergens komen halen",
        "ru": "забирать",
        "uk": "забирати",
        "en": "pick up"
      },
      "example": "Morgen haal ik mijn document op."
    },
    {
      "term": "de geboorte",
      "meanings": {
        "nl": "het geboren worden",
        "ru": "рождение",
        "uk": "народження",
        "en": "birth"
      },
      "example": "Ze vieren de geboorte van hun kind."
    },
    {
      "term": "aangifte doen van",
      "meanings": {
        "nl": "iets officieel melden",
        "ru": "официально заявлять, регистрировать",
        "uk": "офіційно повідомляти, реєструвати",
        "en": "officially report, register"
      },
      "example": "Ze doen aangifte van de geboorte."
    },
    {
      "term": "terechtkunnen",
      "meanings": {
        "nl": "ergens hulp of een dienst kunnen krijgen",
        "ru": "иметь возможность обратиться",
        "uk": "мати можливість звернутися",
        "en": "be able to go somewhere for help"
      },
      "example": "Waar kan ik terecht voor informatie?"
    },
    {
      "term": "de balie",
      "meanings": {
        "nl": "plek waar een medewerker bezoekers helpt",
        "ru": "стойка обслуживания",
        "uk": "стійка обслуговування",
        "en": "service desk"
      },
      "example": "Meld u bij de balie."
    },
    {
      "term": "de dienstverlening",
      "meanings": {
        "nl": "het aanbieden van diensten",
        "ru": "предоставление услуг",
        "uk": "надання послуг",
        "en": "service provision"
      },
      "example": "De gemeente verbetert haar dienstverlening."
    },
    {
      "term": "bereikbaar",
      "meanings": {
        "nl": "gemakkelijk te bereiken",
        "ru": "доступный, до которого легко добраться",
        "uk": "доступний",
        "en": "accessible"
      },
      "example": "Het kantoor is goed bereikbaar."
    },
    {
      "term": "de locatie",
      "meanings": {
        "nl": "de plek waar iets is",
        "ru": "местоположение",
        "uk": "місце розташування",
        "en": "location"
      },
      "example": "Wat is de nieuwe locatie?"
    },
    {
      "term": "het gebouw",
      "meanings": {
        "nl": "bouwwerk met muren en een dak",
        "ru": "здание",
        "uk": "будівля",
        "en": "building"
      },
      "example": "Het gebouw staat naast het station."
    },
    {
      "term": "het inkomen",
      "meanings": {
        "nl": "geld dat iemand ontvangt",
        "ru": "доход",
        "uk": "дохід",
        "en": "income"
      },
      "example": "Mijn inkomen is veranderd."
    },
    {
      "term": "gelden voor",
      "meanings": {
        "nl": "van toepassing zijn op",
        "ru": "распространяться на",
        "uk": "поширюватися на",
        "en": "apply to"
      },
      "example": "Deze regel geldt voor iedereen."
    },
    {
      "term": "vanaf",
      "meanings": {
        "nl": "met ingang van een bepaald moment",
        "ru": "начиная с",
        "uk": "починаючи з",
        "en": "from, starting on"
      },
      "example": "Vanaf maandag ben ik vrij."
    },
    {
      "term": "van harte welkom",
      "meanings": {
        "nl": "heel welkom",
        "ru": "сердечно рады видеть",
        "uk": "щиро раді бачити",
        "en": "very welcome"
      },
      "example": "U bent van harte welkom."
    },
    {
      "term": "onthouden",
      "meanings": {
        "nl": "niet vergeten",
        "ru": "запоминать",
        "uk": "запам’ятовувати",
        "en": "remember"
      },
      "example": "Ik onthoud het adres."
    }
  ],
  "questions": [
    {
      "type": "choice",
      "prompt": "Over welke gemeente gaat de video?",
      "options": [
        "Utrecht",
        "Leiden",
        "Rotterdam"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Het gaat over Leiden.",
        "ru": "Речь о Лейдене.",
        "uk": "Йдеться про Лейден.",
        "en": "It is about Leiden."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat verandert er volgens de video?",
      "options": [
        "De gemeente krijgt een nieuw stadskantoor",
        "Het station sluit",
        "De rijexamens stoppen"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "De gemeentelijke balies verhuizen.",
        "ru": "Муниципальные стойки обслуживания переезжают.",
        "uk": "Муніципальні стійки обслуговування переїжджають.",
        "en": "The municipal service desks move."
      }
    },
    {
      "type": "choice",
      "prompt": "Welk document noemen ze bij de vakantie?",
      "options": [
        "Een diploma",
        "Een huurcontract",
        "Een paspoort"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "De reizigers hebben paspoorten nodig.",
        "ru": "Путешественникам нужны паспорта.",
        "uk": "Мандрівникам потрібні паспорти.",
        "en": "The travellers need passports."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat kun je na het slagen voor je rijexamen ophalen?",
      "options": [
        "Een rijbewijs",
        "Een treinkaartje",
        "Een schoolboek"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Je kunt je rijbewijs ophalen.",
        "ru": "Можно забрать водительские права.",
        "uk": "Можна забрати водійське посвідчення.",
        "en": "You can collect your driving licence."
      }
    },
    {
      "type": "choice",
      "prompt": "Waarvoor kunnen ouders van een pasgeboren kind terecht?",
      "options": [
        "Een rijles",
        "Aangifte van geboorte",
        "Een vakantie boeken"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "De gemeente verzorgt de geboorteaangifte.",
        "ru": "В муниципалитете регистрируют рождение.",
        "uk": "У муніципалітеті реєструють народження.",
        "en": "The municipality handles birth registration."
      }
    },
    {
      "type": "choice",
      "prompt": "Hoe heet het gebouw van het nieuwe stadskantoor in de video?",
      "options": [
        "Centrum",
        "Ludens",
        "Level"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Het gebouw heet Level.",
        "ru": "Здание называется Level.",
        "uk": "Будівля називається Level.",
        "en": "The building is called Level."
      }
    },
    {
      "type": "choice",
      "prompt": "Waar ligt het gebouw volgens de video?",
      "options": [
        "Naast het centraal station",
        "Naast een zwembad",
        "Buiten de stad"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Het ligt bij het centraal station.",
        "ru": "Оно рядом с центральным вокзалом.",
        "uk": "Воно поруч із центральним вокзалом.",
        "en": "It is next to the central station."
      }
    },
    {
      "type": "choice",
      "prompt": "Welke andere dienstverlening wordt genoemd?",
      "options": [
        "Sport en muziek",
        "Werk en inkomen",
        "Reizen en hotels"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Werk en inkomen worden ook genoemd.",
        "ru": "Также упоминаются работа и доход.",
        "uk": "Також згадуються робота й дохід.",
        "en": "Work and income services are also mentioned."
      }
    },
    {
      "type": "choice",
      "prompt": "Welke bank wordt genoemd?",
      "options": [
        "Een voedselbank",
        "Een commerciële bank",
        "De stadsbank"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "De stadsbank hoort bij de genoemde diensten.",
        "ru": "Среди услуг упоминается городской банк.",
        "uk": "Серед послуг згадується міський банк.",
        "en": "The municipal bank is mentioned."
      }
    },
    {
      "type": "choice",
      "prompt": "Vanaf welke datum was het nieuwe kantoor volgens de aankondiging open?",
      "options": [
        "6 januari 2020",
        "6 juni 2020",
        "1 januari 2021"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "De aangekondigde datum is 6 januari 2020.",
        "ru": "Объявленная дата — 6 января 2020 года.",
        "uk": "Оголошена дата — 6 січня 2020 року.",
        "en": "The announced date is 6 January 2020."
      }
    }
  ],
  "review": [
    {
      "type": "choice",
      "prompt": "Wat betekent 'de gemeente'?",
      "options": [
        "lokaal bestuur",
        "het geboren worden",
        "de plek waar iets is"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "de gemeente: lokaal bestuur.",
        "ru": "de gemeente — муниципалитет.",
        "uk": "de gemeente — муніципалітет.",
        "en": "de gemeente — municipality."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'het stadskantoor'?",
      "options": [
        "iets officieel melden",
        "bouwwerk met muren en een dak",
        "kantoor van de gemeente"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "het stadskantoor: kantoor van de gemeente.",
        "ru": "het stadskantoor — муниципальный офис.",
        "uk": "het stadskantoor — муніципальний офіс.",
        "en": "het stadskantoor — municipal office."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'het paspoort'?",
      "options": [
        "geld dat iemand ontvangt",
        "officieel reisdocument",
        "ergens hulp of een dienst kunnen krijgen"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "het paspoort: officieel reisdocument.",
        "ru": "het paspoort — паспорт.",
        "uk": "het paspoort — паспорт.",
        "en": "het paspoort — passport."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: langer geldig maken.",
      "answers": [
        "verlengen"
      ],
      "explanation": {
        "nl": "verlengen: langer geldig maken.",
        "ru": "verlengen — продлевать.",
        "uk": "verlengen — продовжувати.",
        "en": "verlengen — renew, extend."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: document waarmee je mag autorijden.",
      "answers": [
        "het rijbewijs",
        "rijbewijs"
      ],
      "explanation": {
        "nl": "het rijbewijs: document waarmee je mag autorijden.",
        "ru": "het rijbewijs — водительские права.",
        "uk": "het rijbewijs — водійське посвідчення.",
        "en": "het rijbewijs — driving licence."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'slagen voor'?",
      "options": [
        "heel welkom",
        "een examen met succes afleggen",
        "gemakkelijk te bereiken"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "slagen voor: een examen met succes afleggen.",
        "ru": "slagen voor — сдать экзамен.",
        "uk": "slagen voor — скласти іспит.",
        "en": "slagen voor — pass an exam."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'ophalen'?",
      "options": [
        "iets of iemand ergens komen halen",
        "de plek waar iets is",
        "niet vergeten"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "ophalen: iets of iemand ergens komen halen.",
        "ru": "ophalen — забирать.",
        "uk": "ophalen — забирати.",
        "en": "ophalen — pick up."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'de geboorte'?",
      "options": [
        "bouwwerk met muren en een dak",
        "lokaal bestuur",
        "het geboren worden"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "de geboorte: het geboren worden.",
        "ru": "de geboorte — рождение.",
        "uk": "de geboorte — народження.",
        "en": "de geboorte — birth."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: iets officieel melden.",
      "answers": [
        "aangifte doen van"
      ],
      "explanation": {
        "nl": "aangifte doen van: iets officieel melden.",
        "ru": "aangifte doen van — официально заявлять, регистрировать.",
        "uk": "aangifte doen van — офіційно повідомляти, реєструвати.",
        "en": "aangifte doen van — officially report, register."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: ergens hulp of een dienst kunnen krijgen.",
      "answers": [
        "terechtkunnen"
      ],
      "explanation": {
        "nl": "terechtkunnen: ergens hulp of een dienst kunnen krijgen.",
        "ru": "terechtkunnen — иметь возможность обратиться.",
        "uk": "terechtkunnen — мати можливість звернутися.",
        "en": "terechtkunnen — be able to go somewhere for help."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'de balie'?",
      "options": [
        "met ingang van een bepaald moment",
        "langer geldig maken",
        "plek waar een medewerker bezoekers helpt"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "de balie: plek waar een medewerker bezoekers helpt.",
        "ru": "de balie — стойка обслуживания.",
        "uk": "de balie — стійка обслуговування.",
        "en": "de balie — service desk."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'de dienstverlening'?",
      "options": [
        "document waarmee je mag autorijden",
        "het aanbieden van diensten",
        "heel welkom"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "de dienstverlening: het aanbieden van diensten.",
        "ru": "de dienstverlening — предоставление услуг.",
        "uk": "de dienstverlening — надання послуг.",
        "en": "de dienstverlening — service provision."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'bereikbaar'?",
      "options": [
        "gemakkelijk te bereiken",
        "niet vergeten",
        "een examen met succes afleggen"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "bereikbaar: gemakkelijk te bereiken.",
        "ru": "bereikbaar — доступный, до которого легко добраться.",
        "uk": "bereikbaar — доступний.",
        "en": "bereikbaar — accessible."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: de plek waar iets is.",
      "answers": [
        "de locatie",
        "locatie"
      ],
      "explanation": {
        "nl": "de locatie: de plek waar iets is.",
        "ru": "de locatie — местоположение.",
        "uk": "de locatie — місце розташування.",
        "en": "de locatie — location."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: bouwwerk met muren en een dak.",
      "answers": [
        "het gebouw",
        "gebouw"
      ],
      "explanation": {
        "nl": "het gebouw: bouwwerk met muren en een dak.",
        "ru": "het gebouw — здание.",
        "uk": "het gebouw — будівля.",
        "en": "het gebouw — building."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'het inkomen'?",
      "options": [
        "geld dat iemand ontvangt",
        "officieel reisdocument",
        "iets officieel melden"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "het inkomen: geld dat iemand ontvangt.",
        "ru": "het inkomen — доход.",
        "uk": "het inkomen — дохід.",
        "en": "het inkomen — income."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'gelden voor'?",
      "options": [
        "langer geldig maken",
        "ergens hulp of een dienst kunnen krijgen",
        "van toepassing zijn op"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "gelden voor: van toepassing zijn op.",
        "ru": "gelden voor — распространяться на.",
        "uk": "gelden voor — поширюватися на.",
        "en": "gelden voor — apply to."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'vanaf'?",
      "options": [
        "plek waar een medewerker bezoekers helpt",
        "met ingang van een bepaald moment",
        "document waarmee je mag autorijden"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "vanaf: met ingang van een bepaald moment.",
        "ru": "vanaf — начиная с.",
        "uk": "vanaf — починаючи з.",
        "en": "vanaf — from, starting on."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: heel welkom.",
      "answers": [
        "van harte welkom"
      ],
      "explanation": {
        "nl": "van harte welkom: heel welkom.",
        "ru": "van harte welkom — сердечно рады видеть.",
        "uk": "van harte welkom — щиро раді бачити.",
        "en": "van harte welkom — very welcome."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: niet vergeten.",
      "answers": [
        "onthouden"
      ],
      "explanation": {
        "nl": "onthouden: niet vergeten.",
        "ru": "onthouden — запоминать.",
        "uk": "onthouden — запам’ятовувати.",
        "en": "onthouden — remember."
      }
    }
  ],
  "grammarExercises": [
    {
      "type": "choice",
      "prompt": "Ik ___ morgen mijn rijbewijs ___.",
      "options": [
        "haal / op",
        "op / haal",
        "halen / op"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Ophalen is scheidbaar.",
        "ru": "Ophalen — разделяемый глагол.",
        "uk": "Ophalen — відокремлюване дієслово.",
        "en": "Ophalen is separable."
      }
    },
    {
      "type": "choice",
      "prompt": "Waar ___ ik mijn paspoort verlengen?",
      "options": [
        "moeten",
        "kan",
        "kunnen"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Bij ik gebruik je kan of kun.",
        "ru": "С ik используется kan или kun.",
        "uk": "З ik вживаємо kan або kun.",
        "en": "Use kan or kun with ik."
      }
    },
    {
      "type": "choice",
      "prompt": "Als ik geslaagd ben, ___",
      "options": [
        "ik haal mijn rijbewijs op.",
        "mijn rijbewijs ik haal op.",
        "haal ik mijn rijbewijs op."
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Na de bijzin komt de persoonsvorm.",
        "ru": "После придаточного идёт глагол.",
        "uk": "Після підрядного речення йде дієслово.",
        "en": "The finite verb follows the subordinate clause."
      }
    },
    {
      "type": "choice",
      "prompt": "Het kantoor ligt ___ het station.",
      "options": [
        "naast",
        "tijdens",
        "vanaf"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Naast geeft een plaats aan.",
        "ru": "Naast означает рядом с.",
        "uk": "Naast означає поруч із.",
        "en": "Naast means next to."
      }
    },
    {
      "type": "choice",
      "prompt": "Ik ben gisteren ___ voor mijn examen.",
      "options": [
        "slagen",
        "geslaagd",
        "geslagen"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Het voltooid deelwoord van slagen is geslaagd.",
        "ru": "Причастие slagen — geslaagd.",
        "uk": "Дієприкметник slagen — geslaagd.",
        "en": "The participle of slagen is geslaagd."
      }
    },
    {
      "type": "choice",
      "prompt": "___ maandag is het kantoor open.",
      "options": [
        "Naast",
        "Onder",
        "Vanaf"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Vanaf geeft het begin aan.",
        "ru": "Vanaf обозначает начало периода.",
        "uk": "Vanaf позначає початок періоду.",
        "en": "Vanaf indicates a starting point."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Ik heb mijn rijbewijs ___ (ophalen).",
      "answers": [
        "opgehaald"
      ],
      "explanation": {
        "nl": "Ophalen wordt opgehaald.",
        "ru": "Причастие — opgehaald.",
        "uk": "Дієприкметник — opgehaald.",
        "en": "The participle is opgehaald."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Morgen ___ ik naar de gemeente. (gaan)",
      "answers": [
        "ga"
      ],
      "explanation": {
        "nl": "Na morgen komt de persoonsvorm.",
        "ru": "После morgen идёт глагол.",
        "uk": "Після morgen йде дієслово.",
        "en": "After morgen comes the finite verb."
      }
    },
    {
      "type": "input",
      "prompt": "Vul het lidwoord in: ___ paspoort.",
      "answers": [
        "het"
      ],
      "explanation": {
        "nl": "Het is het paspoort.",
        "ru": "Артикль het.",
        "uk": "Артикль het.",
        "en": "The article is het."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Deze regel geldt ___ iedereen.",
      "answers": [
        "voor"
      ],
      "explanation": {
        "nl": "De vaste combinatie is gelden voor.",
        "ru": "Устойчивое сочетание — gelden voor.",
        "uk": "Стале сполучення — gelden voor.",
        "en": "The fixed expression is gelden voor."
      }
    }
  ],
  "sentences": [
    {
      "type": "model",
      "prompt": "Vraag beleefd waar je een paspoort kunt aanvragen.",
      "answers": [
        "Kunt u mij vertellen waar ik een paspoort kan aanvragen?"
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Maak een zin met ophalen.",
      "answers": [
        "Ik haal morgen mijn rijbewijs op."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Maak een zin met geslaagd voor.",
      "answers": [
        "Ik ben geslaagd voor mijn rijexamen."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Vraag naar de locatie van het stadskantoor.",
      "answers": [
        "Waar is het stadskantoor?"
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Gebruik vanaf in een zin.",
      "answers": [
        "Vanaf maandag kan ik langskomen."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Maak een zin met terechtkunnen.",
      "answers": [
        "Waar kan ik terecht voor informatie?"
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Vertel in het perfectum wat je gisteren bij de gemeente hebt gedaan.",
      "answers": [
        "Ik heb gisteren mijn paspoort opgehaald."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    }
  ],
  "repeat": [],
  "discussion": [
    "Je paspoort is bijna verlopen. Wat vraag je aan de gemeente?",
    "Je wilt een afspraak maken. Speel een telefoongesprek met een medewerker.",
    "Je hebt je rijexamen gehaald. Vraag hoe je je rijbewijs kunt aanvragen en ophalen.",
    "Je zoekt het stadskantoor. Vraag iemand de weg.",
    "Een vriend heeft een baby gekregen. Welke informatie zou hij bij de gemeente moeten vragen?",
    "Welke diensten van de gemeente zijn voor jou belangrijk?",
    "Je begrijpt de medewerker niet. Hoe vraag je om een eenvoudige uitleg?",
    "Schrijf een kort bericht aan de gemeente waarin je vraagt welke documenten je moet meenemen naar je afspraak."
  ],
  "transcriptAllowed": false,
  "transcriptSummary": "0:00–0:25 — In deze oude aankondiging vertelt de gemeente Leiden over een verandering in haar dienstverlening. In de eerste situatie staan mensen op het punt om op vakantie te gaan. Ze hebben hun paspoorten bij zich. Ze krijgen te horen dat ze voor het vernieuwen van hun paspoort in de toekomst naar het nieuwe stadskantoor kunnen gaan.\n\n0:29–0:46 — De tweede situatie gaat over een rijexamen. Iemand heeft het examen achter de rug en wacht op de uitslag. De boodschap is dat wie slaagt, het rijbewijs bij het nieuwe stadskantoor kan ophalen.\n\n0:50–1:13 — De derde situatie gaat over een pasgeboren kind. De ouders krijgen informatie over de geboorteaangifte. Ook voor het officieel registreren van de geboorte kunnen zij bij het nieuwe stadskantoor terecht.\n\n1:13–1:38 — De gemeente brengt haar balies samen op een locatie die gemakkelijk te bereiken is. Volgens de aankondiging komt het stadskantoor in gebouw Level, naast het centraal station van Leiden. De verhuizing betreft niet alleen paspoorten, rijbewijzen en geboorteaangiften, maar ook diensten voor werk en inkomen en de stadsbank.\n\n1:38–1:55 — De aangekondigde openingsdatum is 6 januari 2020. Vanaf die datum zijn bezoekers welkom in het nieuwe kantoor. Let op: dit is informatie uit een historische video, geen actuele bevestiging van het adres of de dienstverlening."
});

VIDEO_LESSONS.push({
  "id": "plasticsoep-problemen-in-de-wereld",
  "published": true,
  "level": "B1",
  "topic": "society",
  "grammar": [
    "order",
    "past",
    "separable",
    "prepositions",
    "other"
  ],
  "minutes": 50,
  "start": 0,
  "end": 117,
  "youtube": "qX7EYLCc4rQ",
  "title": "Plasticsoep – Problemen in de wereld",
  "description": {
    "nl": "Leer oorzaken en gevolgen van plasticvervuiling uitleggen en oplossingen voorstellen.",
    "ru": "Учитесь объяснять причины и последствия пластикового загрязнения и предлагать решения.",
    "uk": "Навчіться пояснювати причини й наслідки пластикового забруднення та пропонувати рішення.",
    "en": "Learn to explain causes and consequences of plastic pollution and propose solutions."
  },
  "publisher": "Gemeente De Wolden",
  "sourceUrl": "https://youtu.be/qX7EYLCc4rQ",
  "background": {
    "nl": "De animatie laat zien hoe afval op straat uiteindelijk in zee kan belanden. Denk na over de invloed van dagelijkse keuzes.",
    "ru": "Анимация показывает, как уличный мусор может попасть в море. Подумайте о влиянии повседневных решений.",
    "uk": "Анімація показує, як вуличне сміття може потрапити в море. Подумайте про вплив щоденних рішень.",
    "en": "The animation shows how litter can end up in the sea. Think about the impact of everyday choices."
  },
  "warmup": [
    "Wat versta je onder plasticvervuiling?",
    "Waar zie je in jouw omgeving zwerfafval?",
    "Waarom gooien mensen soms afval op straat?",
    "Welke plastic producten gebruik je dagelijks?",
    "Wie is volgens jou verantwoordelijk voor een schone omgeving?"
  ],
  "vocabulary": [
    {
      "term": "geen kwaad kunnen",
      "meanings": {
        "nl": "onschadelijk zijn",
        "ru": "не причинять вреда",
        "uk": "не завдавати шкоди",
        "en": "do no harm"
      },
      "example": "Een klein foutje lijkt geen kwaad te kunnen."
    },
    {
      "term": "het gevolg",
      "meanings": {
        "nl": "wat door iets anders ontstaat",
        "ru": "последствие",
        "uk": "наслідок",
        "en": "consequence"
      },
      "example": "Afval heeft gevolgen voor de natuur."
    },
    {
      "term": "besluiten om",
      "meanings": {
        "nl": "een keuze maken om iets te doen",
        "ru": "решить сделать",
        "uk": "вирішити зробити",
        "en": "decide to"
      },
      "example": "We besluiten om afval op te ruimen."
    },
    {
      "term": "de schaduw",
      "meanings": {
        "nl": "plek waar de zon niet direct schijnt",
        "ru": "тень",
        "uk": "тінь",
        "en": "shade"
      },
      "example": "We zitten in de schaduw."
    },
    {
      "term": "de prullenbak",
      "meanings": {
        "nl": "bak voor afval",
        "ru": "мусорная корзина",
        "uk": "смітник",
        "en": "bin"
      },
      "example": "Gooi het papier in de prullenbak."
    },
    {
      "term": "de verpakking",
      "meanings": {
        "nl": "materiaal om een product heen",
        "ru": "упаковка",
        "uk": "паковання",
        "en": "packaging"
      },
      "example": "De verpakking is van plastic."
    },
    {
      "term": "smullen van",
      "meanings": {
        "nl": "met veel plezier eten",
        "ru": "лакомиться",
        "uk": "ласувати",
        "en": "enjoy eating"
      },
      "example": "De kinderen smullen van hun ijsjes."
    },
    {
      "term": "de sloot",
      "meanings": {
        "nl": "smalle watergang",
        "ru": "канава",
        "uk": "канава",
        "en": "ditch"
      },
      "example": "Het afval ligt in de sloot."
    },
    {
      "term": "wegwaaien",
      "meanings": {
        "nl": "door de wind verdwijnen",
        "ru": "улетать от ветра",
        "uk": "відлітати від вітру",
        "en": "blow away"
      },
      "example": "Het zakje waait weg."
    },
    {
      "term": "meedrijven",
      "meanings": {
        "nl": "met het water mee bewegen",
        "ru": "плыть по течению",
        "uk": "пливти за течією",
        "en": "float along"
      },
      "example": "Het afval drijft mee."
    },
    {
      "term": "de stroming",
      "meanings": {
        "nl": "beweging van water in een richting",
        "ru": "течение",
        "uk": "течія",
        "en": "current"
      },
      "example": "De stroming voert afval mee."
    },
    {
      "term": "terechtkomen",
      "meanings": {
        "nl": "uiteindelijk ergens belanden",
        "ru": "оказываться",
        "uk": "опинятися",
        "en": "end up"
      },
      "example": "Plastic komt in zee terecht."
    },
    {
      "term": "weggooien",
      "meanings": {
        "nl": "iets bij het afval doen",
        "ru": "выбрасывать",
        "uk": "викидати",
        "en": "throw away"
      },
      "example": "Gooi je afval niet op straat weg."
    },
    {
      "term": "de golf",
      "meanings": {
        "nl": "bewegende verhoging van water",
        "ru": "волна",
        "uk": "хвиля",
        "en": "wave"
      },
      "example": "De golven zijn hoog."
    },
    {
      "term": "vermengen",
      "meanings": {
        "nl": "verschillende dingen door elkaar mengen",
        "ru": "смешивать",
        "uk": "змішувати",
        "en": "mix together"
      },
      "example": "De stroming vermengt de deeltjes."
    },
    {
      "term": "de plasticsoep",
      "meanings": {
        "nl": "plastic afval dat zich in zee verspreidt en ophoopt",
        "ru": "скопление пластикового мусора в океане",
        "uk": "скупчення пластикового сміття в океані",
        "en": "plastic pollution in the ocean"
      },
      "example": "Plasticsoep bedreigt zeedieren."
    },
    {
      "term": "het voedsel",
      "meanings": {
        "nl": "wat mensen of dieren eten",
        "ru": "пища",
        "uk": "їжа",
        "en": "food"
      },
      "example": "Dieren zoeken voedsel."
    },
    {
      "term": "verteren",
      "meanings": {
        "nl": "voedsel in het lichaam afbreken",
        "ru": "переваривать",
        "uk": "перетравлювати",
        "en": "digest"
      },
      "example": "Dieren kunnen plastic niet verteren."
    },
    {
      "term": "schrikken van",
      "meanings": {
        "nl": "plotseling bang of geschokt worden door iets",
        "ru": "пугаться, быть потрясённым",
        "uk": "лякатися, бути враженим",
        "en": "be shocked by"
      },
      "example": "Ze schrikken van het nieuws."
    },
    {
      "term": "actie ondernemen",
      "meanings": {
        "nl": "iets doen om een probleem aan te pakken",
        "ru": "предпринимать действия",
        "uk": "вживати заходів",
        "en": "take action"
      },
      "example": "We moeten samen actie ondernemen."
    }
  ],
  "questions": [
    {
      "type": "choice",
      "prompt": "Welke boodschap staat centraal?",
      "options": [
        "Kleine handelingen kunnen grote gevolgen hebben",
        "Kinderen moeten vaker ijs eten",
        "De zee maakt afval vanzelf onschadelijk"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Een onschuldige handeling kan schade veroorzaken.",
        "ru": "Безобидный на первый взгляд поступок может причинить вред.",
        "uk": "На перший погляд невинний вчинок може завдати шкоди.",
        "en": "An apparently harmless action can cause damage."
      }
    },
    {
      "type": "choice",
      "prompt": "Waarom brengen Daisy en Koen hun verpakking niet naar de prullenbak?",
      "options": [
        "De bak is vol",
        "Het is heet en de bak staat ver weg",
        "Ze weten niet wat afval is"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Door de hitte willen ze niet naar de verre bak lopen.",
        "ru": "Из-за жары они не хотят идти к далёкой урне.",
        "uk": "Через спеку вони не хочуть іти до далекого смітника.",
        "en": "Because of the heat they do not want to walk to the distant bin."
      }
    },
    {
      "type": "choice",
      "prompt": "Hoe belandt de verpakking in de sloot?",
      "options": [
        "Een vogel neemt haar mee",
        "De kinderen gooien haar in het water",
        "De wind blaast haar weg"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "De wind voert de verpakking naar de sloot.",
        "ru": "Ветер уносит упаковку в канаву.",
        "uk": "Вітер зносить паковання в канаву.",
        "en": "The wind blows the wrapper into the ditch."
      }
    },
    {
      "type": "choice",
      "prompt": "Hoe bereikt het afval de zee?",
      "options": [
        "Via sloten en rivieren",
        "Via vuilniswagens",
        "Via regenwolken"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "De waterstroming voert het afval naar zee.",
        "ru": "Течение несёт мусор в море.",
        "uk": "Течія несе сміття в море.",
        "en": "Water currents carry the waste to the sea."
      }
    },
    {
      "type": "choice",
      "prompt": "Waardoor valt plastic in kleinere stukjes uiteen?",
      "options": [
        "Door vissen",
        "Door de zon en de golven",
        "Door afvalbakken"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Zonlicht en golven breken plastic in stukjes.",
        "ru": "Солнце и волны дробят пластик.",
        "uk": "Сонце й хвилі подрібнюють пластик.",
        "en": "Sunlight and waves break plastic into pieces."
      }
    },
    {
      "type": "choice",
      "prompt": "Hoeveel grote zeestromen noemt de video?",
      "options": [
        "Twee",
        "Drie",
        "Vijf"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "De video noemt vijf grote zeestromen.",
        "ru": "В видео названы пять крупных морских течений.",
        "uk": "У відео названо п’ять великих морських течій.",
        "en": "The video mentions five major ocean currents."
      }
    },
    {
      "type": "choice",
      "prompt": "Waarom eten sommige zeedieren plastic?",
      "options": [
        "Ze zien het aan voor voedsel",
        "Ze kunnen alleen plastic eten",
        "Ze willen de zee schoonmaken"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Ze verwarren plastic met voedsel.",
        "ru": "Они принимают пластик за пищу.",
        "uk": "Вони плутають пластик з їжею.",
        "en": "They mistake plastic for food."
      }
    },
    {
      "type": "choice",
      "prompt": "Waarom kan het eten van plastic dodelijk zijn?",
      "options": [
        "Plastic verandert in zout",
        "Dieren kunnen het niet verteren en hun maag raakt vol",
        "Dieren worden er altijd direct ziek van"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Onverteerbaar plastic kan zich in de maag ophopen.",
        "ru": "Неперевариваемый пластик может накапливаться в желудке.",
        "uk": "Неперетравний пластик може накопичуватися в шлунку.",
        "en": "Indigestible plastic can accumulate in the stomach."
      }
    },
    {
      "type": "choice",
      "prompt": "Hoe ontdekken de kinderen de gevolgen?",
      "options": [
        "Via een schoolboek",
        "Via een brief",
        "Via het Jeugdjournaal"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Ze zien beelden op het Jeugdjournaal.",
        "ru": "Они видят кадры в детских новостях.",
        "uk": "Вони бачать кадри в дитячих новинах.",
        "en": "They see footage on the children's news."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat willen ze uiteindelijk doen?",
      "options": [
        "Samen met andere kinderen actie ondernemen",
        "Nog meer ijsjes kopen",
        "Het probleem vergeten"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Ze willen samen iets tegen het probleem doen.",
        "ru": "Они хотят вместе бороться с проблемой.",
        "uk": "Вони хочуть разом протидіяти проблемі.",
        "en": "They want to tackle the problem together."
      }
    }
  ],
  "review": [
    {
      "type": "choice",
      "prompt": "Wat betekent 'geen kwaad kunnen'?",
      "options": [
        "onschadelijk zijn",
        "smalle watergang",
        "bewegende verhoging van water"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "geen kwaad kunnen: onschadelijk zijn.",
        "ru": "geen kwaad kunnen — не причинять вреда.",
        "uk": "geen kwaad kunnen — не завдавати шкоди.",
        "en": "geen kwaad kunnen — do no harm."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'het gevolg'?",
      "options": [
        "door de wind verdwijnen",
        "verschillende dingen door elkaar mengen",
        "wat door iets anders ontstaat"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "het gevolg: wat door iets anders ontstaat.",
        "ru": "het gevolg — последствие.",
        "uk": "het gevolg — наслідок.",
        "en": "het gevolg — consequence."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'besluiten om'?",
      "options": [
        "plastic afval dat zich in zee verspreidt en ophoopt",
        "een keuze maken om iets te doen",
        "met het water mee bewegen"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "besluiten om: een keuze maken om iets te doen.",
        "ru": "besluiten om — решить сделать.",
        "uk": "besluiten om — вирішити зробити.",
        "en": "besluiten om — decide to."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: plek waar de zon niet direct schijnt.",
      "answers": [
        "de schaduw",
        "schaduw"
      ],
      "explanation": {
        "nl": "de schaduw: plek waar de zon niet direct schijnt.",
        "ru": "de schaduw — тень.",
        "uk": "de schaduw — тінь.",
        "en": "de schaduw — shade."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: bak voor afval.",
      "answers": [
        "de prullenbak",
        "prullenbak"
      ],
      "explanation": {
        "nl": "de prullenbak: bak voor afval.",
        "ru": "de prullenbak — мусорная корзина.",
        "uk": "de prullenbak — смітник.",
        "en": "de prullenbak — bin."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'de verpakking'?",
      "options": [
        "plotseling bang of geschokt worden door iets",
        "materiaal om een product heen",
        "iets bij het afval doen"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "de verpakking: materiaal om een product heen.",
        "ru": "de verpakking — упаковка.",
        "uk": "de verpakking — паковання.",
        "en": "de verpakking — packaging."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'smullen van'?",
      "options": [
        "met veel plezier eten",
        "bewegende verhoging van water",
        "iets doen om een probleem aan te pakken"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "smullen van: met veel plezier eten.",
        "ru": "smullen van — лакомиться.",
        "uk": "smullen van — ласувати.",
        "en": "smullen van — enjoy eating."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'de sloot'?",
      "options": [
        "verschillende dingen door elkaar mengen",
        "onschadelijk zijn",
        "smalle watergang"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "de sloot: smalle watergang.",
        "ru": "de sloot — канава.",
        "uk": "de sloot — канава.",
        "en": "de sloot — ditch."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: door de wind verdwijnen.",
      "answers": [
        "wegwaaien"
      ],
      "explanation": {
        "nl": "wegwaaien: door de wind verdwijnen.",
        "ru": "wegwaaien — улетать от ветра.",
        "uk": "wegwaaien — відлітати від вітру.",
        "en": "wegwaaien — blow away."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: met het water mee bewegen.",
      "answers": [
        "meedrijven"
      ],
      "explanation": {
        "nl": "meedrijven: met het water mee bewegen.",
        "ru": "meedrijven — плыть по течению.",
        "uk": "meedrijven — пливти за течією.",
        "en": "meedrijven — float along."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'de stroming'?",
      "options": [
        "voedsel in het lichaam afbreken",
        "plek waar de zon niet direct schijnt",
        "beweging van water in een richting"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "de stroming: beweging van water in een richting.",
        "ru": "de stroming — течение.",
        "uk": "de stroming — течія.",
        "en": "de stroming — current."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'terechtkomen'?",
      "options": [
        "bak voor afval",
        "uiteindelijk ergens belanden",
        "plotseling bang of geschokt worden door iets"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "terechtkomen: uiteindelijk ergens belanden.",
        "ru": "terechtkomen — оказываться.",
        "uk": "terechtkomen — опинятися.",
        "en": "terechtkomen — end up."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'weggooien'?",
      "options": [
        "iets bij het afval doen",
        "iets doen om een probleem aan te pakken",
        "materiaal om een product heen"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "weggooien: iets bij het afval doen.",
        "ru": "weggooien — выбрасывать.",
        "uk": "weggooien — викидати.",
        "en": "weggooien — throw away."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: bewegende verhoging van water.",
      "answers": [
        "de golf",
        "golf"
      ],
      "explanation": {
        "nl": "de golf: bewegende verhoging van water.",
        "ru": "de golf — волна.",
        "uk": "de golf — хвиля.",
        "en": "de golf — wave."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: verschillende dingen door elkaar mengen.",
      "answers": [
        "vermengen"
      ],
      "explanation": {
        "nl": "vermengen: verschillende dingen door elkaar mengen.",
        "ru": "vermengen — смешивать.",
        "uk": "vermengen — змішувати.",
        "en": "vermengen — mix together."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'de plasticsoep'?",
      "options": [
        "plastic afval dat zich in zee verspreidt en ophoopt",
        "een keuze maken om iets te doen",
        "door de wind verdwijnen"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "de plasticsoep: plastic afval dat zich in zee verspreidt en ophoopt.",
        "ru": "de plasticsoep — скопление пластикового мусора в океане.",
        "uk": "de plasticsoep — скупчення пластикового сміття в океані.",
        "en": "de plasticsoep — plastic pollution in the ocean."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'het voedsel'?",
      "options": [
        "plek waar de zon niet direct schijnt",
        "met het water mee bewegen",
        "wat mensen of dieren eten"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "het voedsel: wat mensen of dieren eten.",
        "ru": "het voedsel — пища.",
        "uk": "het voedsel — їжа.",
        "en": "het voedsel — food."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'verteren'?",
      "options": [
        "beweging van water in een richting",
        "voedsel in het lichaam afbreken",
        "bak voor afval"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "verteren: voedsel in het lichaam afbreken.",
        "ru": "verteren — переваривать.",
        "uk": "verteren — перетравлювати.",
        "en": "verteren — digest."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: plotseling bang of geschokt worden door iets.",
      "answers": [
        "schrikken van"
      ],
      "explanation": {
        "nl": "schrikken van: plotseling bang of geschokt worden door iets.",
        "ru": "schrikken van — пугаться, быть потрясённым.",
        "uk": "schrikken van — лякатися, бути враженим.",
        "en": "schrikken van — be shocked by."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf het Nederlandse woord of de uitdrukking: iets doen om een probleem aan te pakken.",
      "answers": [
        "actie ondernemen"
      ],
      "explanation": {
        "nl": "actie ondernemen: iets doen om een probleem aan te pakken.",
        "ru": "actie ondernemen — предпринимать действия.",
        "uk": "actie ondernemen — вживати заходів.",
        "en": "actie ondernemen — take action."
      }
    }
  ],
  "grammarExercises": [
    {
      "type": "choice",
      "prompt": "Het is erg heet. ___ willen ze niet naar de prullenbak lopen.",
      "options": [
        "Daarom",
        "Terwijl",
        "Hoewel"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Daarom geeft een gevolg van een reden aan.",
        "ru": "Daarom вводит следствие причины.",
        "uk": "Daarom вводить наслідок причини.",
        "en": "Daarom introduces a consequence of a reason."
      }
    },
    {
      "type": "choice",
      "prompt": "De wind blaast de verpakking weg. ___ belandt die in de sloot.",
      "options": [
        "Hoewel",
        "Daardoor",
        "Terwijl"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Daardoor verwijst naar een oorzaak.",
        "ru": "Daardoor указывает на причину результата.",
        "uk": "Daardoor вказує на причину результату.",
        "en": "Daardoor refers to a cause."
      }
    },
    {
      "type": "choice",
      "prompt": "De dieren kunnen plastic niet verteren, ___ hun maag steeds voller raakt.",
      "options": [
        "want",
        "daarom",
        "waardoor"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Waardoor leidt een gevolgzin in.",
        "ru": "Waardoor вводит придаточное следствия.",
        "uk": "Waardoor вводить підрядне наслідку.",
        "en": "Waardoor introduces a result clause."
      }
    },
    {
      "type": "choice",
      "prompt": "___ de kinderen eten, waait het afval weg.",
      "options": [
        "Terwijl",
        "Daarom",
        "Daardoor"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Terwijl verbindt gelijktijdige gebeurtenissen.",
        "ru": "Terwijl связывает одновременные события.",
        "uk": "Terwijl поєднує одночасні події.",
        "en": "Terwijl links simultaneous events."
      }
    },
    {
      "type": "choice",
      "prompt": "Het afval komt in zee terecht doordat ___.",
      "options": [
        "het drijft met de stroming mee",
        "het met de stroming meedrijft",
        "drijft het met de stroming mee"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "In de bijzin staat meedrijft achteraan.",
        "ru": "В придаточном meedrijft стоит в конце.",
        "uk": "У підрядному meedrijft стоїть у кінці.",
        "en": "Meedrijft goes at the end of the subordinate clause."
      }
    },
    {
      "type": "choice",
      "prompt": "Ze besluiten ___ het schoolplein schoon te maken.",
      "options": [
        "voor",
        "aan",
        "om"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Besluiten om iets te doen is een vaste constructie.",
        "ru": "Besluiten om iets te doen — устойчивая конструкция.",
        "uk": "Besluiten om iets te doen — стала конструкція.",
        "en": "Besluiten om iets te doen is a fixed construction."
      }
    },
    {
      "type": "input",
      "prompt": "Vul het gevolgwoord in: De verpakking waait weg, ___ die in het water belandt.",
      "answers": [
        "waardoor"
      ],
      "explanation": {
        "nl": "Waardoor verbindt oorzaak en gevolg in één zin.",
        "ru": "Waardoor связывает причину и следствие в одном предложении.",
        "uk": "Waardoor поєднує причину й наслідок в одному реченні.",
        "en": "Waardoor links cause and result in one sentence."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Het afval is in zee ___ (terechtkomen).",
      "answers": [
        "terechtgekomen"
      ],
      "explanation": {
        "nl": "Terechtkomen krijgt zijn en terechtgekomen.",
        "ru": "Terechtkomen образует перфект с zijn и terechtgekomen.",
        "uk": "Terechtkomen утворює перфект із zijn та terechtgekomen.",
        "en": "Terechtkomen takes zijn and terechtgekomen."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: De kinderen schrikken ___ het nieuws.",
      "answers": [
        "van"
      ],
      "explanation": {
        "nl": "De vaste combinatie is schrikken van.",
        "ru": "Устойчивое сочетание — schrikken van.",
        "uk": "Стале сполучення — schrikken van.",
        "en": "The fixed expression is schrikken van."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Plastic blijft liggen doordat mensen het niet ___ (opruimen).",
      "answers": [
        "opruimen"
      ],
      "explanation": {
        "nl": "In de bijzin blijft het scheidbare werkwoord bij elkaar.",
        "ru": "В придаточном разделяемый глагол не разделяется.",
        "uk": "У підрядному відокремлюване дієслово не розділяється.",
        "en": "The separable verb stays together in the subordinate clause."
      }
    }
  ],
  "sentences": [
    {
      "type": "model",
      "prompt": "Verbind met doordat: Het afval komt in de sloot. De wind blaast het weg.",
      "answers": [
        "Het afval komt in de sloot doordat de wind het wegblaast."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Gebruik daardoor om een gevolg te beschrijven.",
      "answers": [
        "Mensen laten afval liggen. Daardoor raakt de omgeving vervuild."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Verbind met terwijl: De kinderen eten. Het plastic waait weg.",
      "answers": [
        "Terwijl de kinderen eten, waait het plastic weg."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Gebruik waardoor om het gevaar voor dieren uit te leggen.",
      "answers": [
        "Dieren eten plastic, waardoor hun maag vol kan raken."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Formuleer een oplossing met besluiten om.",
      "answers": [
        "We besluiten om elke week het plein schoon te maken."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Beschrijf in het perfectum wat er met de verpakking is gebeurd.",
      "answers": [
        "De verpakking is via de rivier in zee terechtgekomen."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Geef een advies met daarom.",
      "answers": [
        "Plastic kan dieren schaden. Daarom moeten we afval goed opruimen."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    }
  ],
  "repeat": [],
  "discussion": [
    "Leg in je eigen woorden uit hoe afval van een schoolplein in zee kan belanden.",
    "Welke gevolgen heeft plasticvervuiling voor dieren? Leg de oorzaak en het gevolg uit.",
    "Vind je dat Daisy en Koen verantwoordelijk zijn voor hun afval? Waarom?",
    "Wat kunnen scholen doen om zwerfafval te verminderen? Noem twee maatregelen.",
    "Moeten winkels minder plastic verpakkingen gebruiken? Geef een argument voor en tegen.",
    "Bedenk samen een actieplan voor een schonere buurt. Wie doet wat?",
    "Welke verandering in jouw dagelijks leven zou het meeste verschil kunnen maken?",
    "Schrijf 80–100 woorden aan de gemeente met een voorstel tegen zwerfafval. Gebruik minstens drie oorzaak-gevolgverbindingen."
  ],
  "transcriptAllowed": false,
  "transcriptSummary": "0:00–0:33 — De animatie laat zien dat een kleine, schijnbaar onschuldige handeling ernstige gevolgen kan hebben. Op een warme zomerdag krijgen leerlingen uit groep acht een ijsje. Daisy en Koen zoeken een koele plek onder een boom. De afvalbak staat ver weg op het schoolplein en door de hitte hebben ze geen zin om erheen te lopen. Ze laten hun plastic verpakkingen daarom in het gras liggen.\n\n0:33–0:55 — Terwijl de kinderen eten, merken ze niet dat de wind hun afval naar een sloot blaast. Het plastic blijft op het water drijven. De stroming voert het via sloten en rivieren uiteindelijk naar zee. Zo kan afval dat ver van de kust wordt achtergelaten toch in de oceaan belanden.\n\n0:55–1:14 — De video legt uit dat afval van veel mensen uit verschillende delen van de wereld in zee terechtkomt. Zonlicht en golven zorgen ervoor dat plastic in steeds kleinere deeltjes uiteenvalt. In de animatie worden vijf grote zeestromen genoemd die het plastic bij elkaar brengen en vermengen. Dit verschijnsel wordt plasticsoep genoemd.\n\n1:14–1:31 — Schildpadden, zeehonden en andere dieren kunnen plastic aanzien voor voedsel. Sommige vogels geven het zelfs aan hun jongen. Omdat dieren het plastic niet kunnen verteren, kan het zich in hun maag ophopen. Daardoor kunnen ze uiteindelijk sterven.\n\n1:31–1:57 — Daisy en Koen zien in het Jeugdjournaal beelden van gestorven dieren. Ze begrijpen dat ook hun eigen weggewaaide verpakking aan het probleem kan bijdragen. Ze zijn geschrokken en willen voorkomen dat dit opnieuw gebeurt. Samen met andere kinderen willen ze actie ondernemen. De video eindigt met een vraag aan de kijkers: welke oplossingen kunnen zij bedenken?"
});

VIDEO_LESSONS.push({
  "id": "slaap-en-biologische-klok",
  "published": true,
  "level": "B2",
  "topic": "health",
  "grammar": [
    "order",
    "past",
    "separable",
    "prepositions",
    "other"
  ],
  "minutes": 50,
  "start": 614,
  "end": 795,
  "youtube": "0hUI6YryA2M",
  "title": "Slaap en biologische klok – Ochtend- en avondmensen",
  "description": {
    "nl": "Begrijp een wetenschappelijke uitleg over slaap en bespreek chronotypen en sociale jetlag.",
    "ru": "Поймите научно-популярное объяснение сна и обсудите хронотипы и социальный джетлаг.",
    "uk": "Зрозумійте науково-популярне пояснення сну й обговоріть хронотипи та соціальний джетлаг.",
    "en": "Understand a popular-science explanation of sleep and discuss chronotypes and social jet lag."
  },
  "publisher": "NOS+",
  "sourceUrl": "https://youtu.be/0hUI6YryA2M?t=614",
  "background": {
    "nl": "Bekijk alleen het geselecteerde fragment. De dierennamen zijn beeldspraak voor slaapvoorkeuren, geen medische diagnose.",
    "ru": "Смотрите только выбранный отрывок. Названия животных — метафоры предпочтений сна, а не медицинский диагноз.",
    "uk": "Дивіться лише вибраний уривок. Назви тварин — метафори уподобань сну, а не медичний діагноз.",
    "en": "Watch only the selected excerpt. Animal labels are metaphors for sleep preferences, not medical diagnoses."
  },
  "warmup": [
    "Wanneer ben jij het productiefst?",
    "Wat versta je onder een biologische klok?",
    "Welke invloed heeft je werk- of schoolrooster op je slaap?",
    "Waarom kan schermgebruik voor het slapengaan lastig zijn?",
    "Kun je slaapkwaliteit en slaapritme van elkaar onderscheiden?"
  ],
  "vocabulary": [
    {
      "term": "aanmaken",
      "meanings": {
        "nl": "produceren in het lichaam",
        "ru": "вырабатывать",
        "uk": "виробляти",
        "en": "produce"
      },
      "example": "Het lichaam maakt hormonen aan."
    },
    {
      "term": "de bloeddruk",
      "meanings": {
        "nl": "druk van het bloed in de bloedvaten",
        "ru": "кровяное давление",
        "uk": "кров’яний тиск",
        "en": "blood pressure"
      },
      "example": "De bloeddruk kan dalen."
    },
    {
      "term": "zich voorbereiden op",
      "meanings": {
        "nl": "zich gereedmaken voor",
        "ru": "готовиться к",
        "uk": "готуватися до",
        "en": "prepare for"
      },
      "example": "Ik bereid me voor op de nacht."
    },
    {
      "term": "de prikkel",
      "meanings": {
        "nl": "signaal dat een reactie oproept",
        "ru": "раздражитель, стимул",
        "uk": "подразник, стимул",
        "en": "stimulus"
      },
      "example": "Het scherm geeft visuele prikkels."
    },
    {
      "term": "het slaap-waakritme",
      "meanings": {
        "nl": "patroon van slapen en wakker zijn",
        "ru": "ритм сна и бодрствования",
        "uk": "ритм сну й неспання",
        "en": "sleep-wake rhythm"
      },
      "example": "Mijn slaap-waakritme verandert."
    },
    {
      "term": "het chronotype",
      "meanings": {
        "nl": "natuurlijke voorkeur voor vroege of late slaaptijden",
        "ru": "хронотип",
        "uk": "хронотип",
        "en": "chronotype"
      },
      "example": "Niet iedereen heeft hetzelfde chronotype."
    },
    {
      "term": "het spectrum",
      "meanings": {
        "nl": "reeks met verschillende gradaties",
        "ru": "спектр",
        "uk": "спектр",
        "en": "spectrum"
      },
      "example": "De voorkeuren vormen een spectrum."
    },
    {
      "term": "ergens tussenin zitten",
      "meanings": {
        "nl": "geen van beide uitersten zijn",
        "ru": "быть где-то посередине",
        "uk": "бути десь посередині",
        "en": "fall somewhere in between"
      },
      "example": "Mijn voorkeur zit ergens tussenin."
    },
    {
      "term": "onderverdelen in",
      "meanings": {
        "nl": "in groepen indelen",
        "ru": "подразделять на",
        "uk": "поділяти на",
        "en": "subdivide into"
      },
      "example": "We verdelen de antwoorden onder in groepen."
    },
    {
      "term": "indommelen",
      "meanings": {
        "nl": "geleidelijk in slaap vallen",
        "ru": "задрёмывать",
        "uk": "дрімати",
        "en": "doze off"
      },
      "example": "Op de bank dommel ik in."
    },
    {
      "term": "ontwaken",
      "meanings": {
        "nl": "wakker worden",
        "ru": "пробуждаться",
        "uk": "прокидатися",
        "en": "awaken"
      },
      "example": "Ik ontwaak vroeg."
    },
    {
      "term": "daartegenover staan",
      "meanings": {
        "nl": "een tegenstelling vormen",
        "ru": "противопоставляться",
        "uk": "протиставлятися",
        "en": "contrast with"
      },
      "example": "Daartegenover staat een ander voordeel."
    },
    {
      "term": "uitstellen",
      "meanings": {
        "nl": "naar een later moment verschuiven",
        "ru": "откладывать",
        "uk": "відкладати",
        "en": "postpone"
      },
      "example": "Ik stel het slapengaan uit."
    },
    {
      "term": "doordeweeks",
      "meanings": {
        "nl": "op werkdagen",
        "ru": "по будням",
        "uk": "у будні",
        "en": "on weekdays"
      },
      "example": "Doordeweeks sta ik vroeg op."
    },
    {
      "term": "de nachtrust",
      "meanings": {
        "nl": "rust gedurende de nacht",
        "ru": "ночной отдых",
        "uk": "нічний відпочинок",
        "en": "night's rest"
      },
      "example": "Lawaai verstoort mijn nachtrust."
    },
    {
      "term": "de sociale jetlag",
      "meanings": {
        "nl": "verschil tussen natuurlijke slaaptijden en sociale verplichtingen",
        "ru": "социальный джетлаг",
        "uk": "соціальний джетлаг",
        "en": "social jet lag"
      },
      "example": "Vroege werktijden kunnen sociale jetlag veroorzaken."
    },
    {
      "term": "bevorderlijk voor",
      "meanings": {
        "nl": "gunstig voor",
        "ru": "благоприятный для",
        "uk": "сприятливий для",
        "en": "beneficial to"
      },
      "example": "Rust is bevorderlijk voor concentratie."
    },
    {
      "term": "de omstandigheid",
      "meanings": {
        "nl": "situatie die invloed heeft",
        "ru": "обстоятельство",
        "uk": "обставина",
        "en": "circumstance"
      },
      "example": "Door omstandigheden slaap ik later."
    },
    {
      "term": "fatsoenlijk",
      "meanings": {
        "nl": "naar behoren",
        "ru": "нормально, как следует",
        "uk": "нормально, як слід",
        "en": "properly"
      },
      "example": "Ik kan niet fatsoenlijk slapen."
    },
    {
      "term": "technisch gezien",
      "meanings": {
        "nl": "strikt volgens de definitie",
        "ru": "строго говоря",
        "uk": "строго кажучи",
        "en": "technically speaking"
      },
      "example": "Technisch gezien klopt die indeling niet helemaal."
    }
  ],
  "questions": [
    {
      "type": "choice",
      "prompt": "Welk hormoon wordt volgens de uitleg aangemaakt wanneer het donker wordt?",
      "options": [
        "Adrenaline",
        "Melatonine",
        "Insuline"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Het fragment noemt melatonine.",
        "ru": "В отрывке назван мелатонин.",
        "uk": "В уривку названо мелатонін.",
        "en": "The fragment mentions melatonin."
      }
    },
    {
      "type": "choice",
      "prompt": "Welke veranderingen noemt de presentator bij een stijgende melatoninespiegel?",
      "options": [
        "Hogere bloeddruk en temperatuur",
        "Alleen meer eetlust",
        "Lagere bloeddruk en lichaamstemperatuur"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Volgens de uitleg dalen beide waarden.",
        "ru": "Согласно объяснению, оба показателя снижаются.",
        "uk": "За поясненням, обидва показники знижуються.",
        "en": "According to the explanation, both decrease."
      }
    },
    {
      "type": "choice",
      "prompt": "Waarom bespreekt de presentator schermgebruik?",
      "options": [
        "Licht en visuele prikkels kunnen de voorbereiding op slaap verstoren",
        "Schermen veranderen de tijdzone",
        "Schermen maken iedereen een ochtendmens"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Schermen geven licht en informatie.",
        "ru": "Экраны дают свет и информацию.",
        "uk": "Екрани дають світло та інформацію.",
        "en": "Screens provide light and information."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat bedoelt hij met een spectrum van chronotypen?",
      "options": [
        "Iedereen behoort strikt tot één uiterste",
        "De meeste mensen zitten tussen de uitersten",
        "Iedereen heeft hetzelfde ritme"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "De voorkeuren lopen geleidelijk uiteen.",
        "ru": "Предпочтения различаются постепенно.",
        "uk": "Уподобання різняться поступово.",
        "en": "Preferences vary along a continuum."
      }
    },
    {
      "type": "choice",
      "prompt": "Welke beschrijving past bij de beer?",
      "options": [
        "Moeilijk inslapen en snel ontwaken",
        "Pas laat in de nacht actief worden",
        "Slapen en ontwaken ongeveer met de zon"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "De beer volgt in deze beeldspraak ongeveer het daglicht.",
        "ru": "Медведь в этой метафоре следует световому дню.",
        "uk": "Ведмідь у цій метафорі орієнтується на денне світло.",
        "en": "The bear metaphor roughly follows daylight."
      }
    },
    {
      "type": "choice",
      "prompt": "Waarin verschillen de leeuw en de wolf?",
      "options": [
        "De leeuw is een ochtendmens, de wolf een avondmens",
        "De wolf staat liever vroeg op",
        "Beide hebben dezelfde voorkeur"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "De dieren staan voor tegengestelde slaapvoorkeuren.",
        "ru": "Животные обозначают противоположные предпочтения сна.",
        "uk": "Тварини позначають протилежні уподобання сну.",
        "en": "The animals represent opposite sleep preferences."
      }
    },
    {
      "type": "choice",
      "prompt": "Welk advies geeft de presentator aan de eerste drie typen?",
      "options": [
        "Elke nacht later slapen",
        "Zo veel mogelijk het natuurlijke ritme volgen",
        "Altijd zonder wekker werken"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Het advies is rekening te houden met het eigen chronotype.",
        "ru": "Совет — учитывать собственный хронотип.",
        "uk": "Порада — враховувати власний хронотип.",
        "en": "The advice is to respect one's chronotype."
      }
    },
    {
      "type": "choice",
      "prompt": "Waarom is de doordeweekse wekker vooral lastig voor de wolf?",
      "options": [
        "De wekker maakt het donker",
        "De wolf slaapt altijd overdag",
        "Verplicht vroeg opstaan botst met de late slaapvoorkeur"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Sociale verplichtingen kunnen botsen met het natuurlijke ritme.",
        "ru": "Социальные обязательства могут конфликтовать с естественным ритмом.",
        "uk": "Соціальні обов’язки можуть суперечити природному ритму.",
        "en": "Social obligations can conflict with natural timing."
      }
    },
    {
      "type": "choice",
      "prompt": "Welke werkomstandigheid kan volgens het fragment het ritme verstoren?",
      "options": [
        "Nachtdiensten",
        "Thuiswerken in het algemeen",
        "Een lunchpauze"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "De presentator noemt nachtdiensten.",
        "ru": "Ведущий упоминает ночные смены.",
        "uk": "Ведучий згадує нічні зміни.",
        "en": "The presenter mentions night shifts."
      }
    },
    {
      "type": "choice",
      "prompt": "Waarom is de dolfijn volgens de presentator technisch gezien geen chronotype?",
      "options": [
        "Omdat dolfijnen geen dieren zijn",
        "Omdat slecht slapen op zichzelf niets zegt over de timing van de biologische klok",
        "Omdat iedereen een dolfijn is"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "De beschrijving gaat over slaapkwaliteit, niet over slaapvoorkeur.",
        "ru": "Описание касается качества сна, а не предпочтительного времени.",
        "uk": "Опис стосується якості сну, а не бажаного часу.",
        "en": "The description concerns sleep quality rather than timing."
      }
    }
  ],
  "review": [
    {
      "type": "choice",
      "prompt": "Wat betekent 'aanmaken'?",
      "options": [
        "produceren in het lichaam",
        "geen van beide uitersten zijn",
        "op werkdagen"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "aanmaken: produceren in het lichaam.",
        "ru": "aanmaken — вырабатывать.",
        "uk": "aanmaken — виробляти.",
        "en": "aanmaken — produce."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'de bloeddruk'?",
      "options": [
        "in groepen indelen",
        "rust gedurende de nacht",
        "druk van het bloed in de bloedvaten"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "de bloeddruk: druk van het bloed in de bloedvaten.",
        "ru": "de bloeddruk — кровяное давление.",
        "uk": "de bloeddruk — кров’яний тиск.",
        "en": "de bloeddruk — blood pressure."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'zich voorbereiden op'?",
      "options": [
        "verschil tussen natuurlijke slaaptijden en sociale verplichtingen",
        "zich gereedmaken voor",
        "geleidelijk in slaap vallen"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "zich voorbereiden op: zich gereedmaken voor.",
        "ru": "zich voorbereiden op — готовиться к.",
        "uk": "zich voorbereiden op — готуватися до.",
        "en": "zich voorbereiden op — prepare for."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf de geleerde term: signaal dat een reactie oproept.",
      "answers": [
        "de prikkel",
        "prikkel"
      ],
      "explanation": {
        "nl": "de prikkel: signaal dat een reactie oproept.",
        "ru": "de prikkel — раздражитель, стимул.",
        "uk": "de prikkel — подразник, стимул.",
        "en": "de prikkel — stimulus."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf de geleerde term: patroon van slapen en wakker zijn.",
      "answers": [
        "het slaap-waakritme",
        "slaap-waakritme"
      ],
      "explanation": {
        "nl": "het slaap-waakritme: patroon van slapen en wakker zijn.",
        "ru": "het slaap-waakritme — ритм сна и бодрствования.",
        "uk": "het slaap-waakritme — ритм сну й неспання.",
        "en": "het slaap-waakritme — sleep-wake rhythm."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'het chronotype'?",
      "options": [
        "naar behoren",
        "natuurlijke voorkeur voor vroege of late slaaptijden",
        "naar een later moment verschuiven"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "het chronotype: natuurlijke voorkeur voor vroege of late slaaptijden.",
        "ru": "het chronotype — хронотип.",
        "uk": "het chronotype — хронотип.",
        "en": "het chronotype — chronotype."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'het spectrum'?",
      "options": [
        "reeks met verschillende gradaties",
        "op werkdagen",
        "strikt volgens de definitie"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "het spectrum: reeks met verschillende gradaties.",
        "ru": "het spectrum — спектр.",
        "uk": "het spectrum — спектр.",
        "en": "het spectrum — spectrum."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'ergens tussenin zitten'?",
      "options": [
        "rust gedurende de nacht",
        "produceren in het lichaam",
        "geen van beide uitersten zijn"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "ergens tussenin zitten: geen van beide uitersten zijn.",
        "ru": "ergens tussenin zitten — быть где-то посередине.",
        "uk": "ergens tussenin zitten — бути десь посередині.",
        "en": "ergens tussenin zitten — fall somewhere in between."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf de geleerde term: in groepen indelen.",
      "answers": [
        "onderverdelen in"
      ],
      "explanation": {
        "nl": "onderverdelen in: in groepen indelen.",
        "ru": "onderverdelen in — подразделять на.",
        "uk": "onderverdelen in — поділяти на.",
        "en": "onderverdelen in — subdivide into."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf de geleerde term: geleidelijk in slaap vallen.",
      "answers": [
        "indommelen"
      ],
      "explanation": {
        "nl": "indommelen: geleidelijk in slaap vallen.",
        "ru": "indommelen — задрёмывать.",
        "uk": "indommelen — дрімати.",
        "en": "indommelen — doze off."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'ontwaken'?",
      "options": [
        "situatie die invloed heeft",
        "signaal dat een reactie oproept",
        "wakker worden"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "ontwaken: wakker worden.",
        "ru": "ontwaken — пробуждаться.",
        "uk": "ontwaken — прокидатися.",
        "en": "ontwaken — awaken."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'daartegenover staan'?",
      "options": [
        "patroon van slapen en wakker zijn",
        "een tegenstelling vormen",
        "naar behoren"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "daartegenover staan: een tegenstelling vormen.",
        "ru": "daartegenover staan — противопоставляться.",
        "uk": "daartegenover staan — протиставлятися.",
        "en": "daartegenover staan — contrast with."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'uitstellen'?",
      "options": [
        "naar een later moment verschuiven",
        "strikt volgens de definitie",
        "natuurlijke voorkeur voor vroege of late slaaptijden"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "uitstellen: naar een later moment verschuiven.",
        "ru": "uitstellen — откладывать.",
        "uk": "uitstellen — відкладати.",
        "en": "uitstellen — postpone."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf de geleerde term: op werkdagen.",
      "answers": [
        "doordeweeks"
      ],
      "explanation": {
        "nl": "doordeweeks: op werkdagen.",
        "ru": "doordeweeks — по будням.",
        "uk": "doordeweeks — у будні.",
        "en": "doordeweeks — on weekdays."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf de geleerde term: rust gedurende de nacht.",
      "answers": [
        "de nachtrust",
        "nachtrust"
      ],
      "explanation": {
        "nl": "de nachtrust: rust gedurende de nacht.",
        "ru": "de nachtrust — ночной отдых.",
        "uk": "de nachtrust — нічний відпочинок.",
        "en": "de nachtrust — night's rest."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'de sociale jetlag'?",
      "options": [
        "verschil tussen natuurlijke slaaptijden en sociale verplichtingen",
        "zich gereedmaken voor",
        "in groepen indelen"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "de sociale jetlag: verschil tussen natuurlijke slaaptijden en sociale verplichtingen.",
        "ru": "de sociale jetlag — социальный джетлаг.",
        "uk": "de sociale jetlag — соціальний джетлаг.",
        "en": "de sociale jetlag — social jet lag."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'bevorderlijk voor'?",
      "options": [
        "signaal dat een reactie oproept",
        "geleidelijk in slaap vallen",
        "gunstig voor"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "bevorderlijk voor: gunstig voor.",
        "ru": "bevorderlijk voor — благоприятный для.",
        "uk": "bevorderlijk voor — сприятливий для.",
        "en": "bevorderlijk voor — beneficial to."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'de omstandigheid'?",
      "options": [
        "wakker worden",
        "situatie die invloed heeft",
        "patroon van slapen en wakker zijn"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "de omstandigheid: situatie die invloed heeft.",
        "ru": "de omstandigheid — обстоятельство.",
        "uk": "de omstandigheid — обставина.",
        "en": "de omstandigheid — circumstance."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf de geleerde term: naar behoren.",
      "answers": [
        "fatsoenlijk"
      ],
      "explanation": {
        "nl": "fatsoenlijk: naar behoren.",
        "ru": "fatsoenlijk — нормально, как следует.",
        "uk": "fatsoenlijk — нормально, як слід.",
        "en": "fatsoenlijk — properly."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf de geleerde term: strikt volgens de definitie.",
      "answers": [
        "technisch gezien"
      ],
      "explanation": {
        "nl": "technisch gezien: strikt volgens de definitie.",
        "ru": "technisch gezien — строго говоря.",
        "uk": "technisch gezien — строго кажучи.",
        "en": "technisch gezien — technically speaking."
      }
    }
  ],
  "grammarExercises": [
    {
      "type": "choice",
      "prompt": "Terwijl jij nog wakker bent, ___.",
      "options": [
        "bereidt je lichaam zich voor op slaap",
        "je lichaam bereidt zich voor op slaap",
        "je lichaam zich voorbereidt op slaap"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Na de bijzin volgt inversie.",
        "ru": "После придаточного — инверсия.",
        "uk": "Після підрядного — інверсія.",
        "en": "The subordinate clause triggers inversion."
      }
    },
    {
      "type": "choice",
      "prompt": "Het lichaam krijgt een signaal om melatonine ___.",
      "options": [
        "aanmaken",
        "aan te maken",
        "te aanmaken"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Te staat tussen de delen van het werkwoord.",
        "ru": "Te стоит между частями глагола.",
        "uk": "Te стоїть між частинами дієслова.",
        "en": "Te separates the verb parts."
      }
    },
    {
      "type": "choice",
      "prompt": "De wolf gaat laat slapen. ___ staat de leeuw, die vroeg opstaat.",
      "options": [
        "Daardoor",
        "Waarmee",
        "Daartegenover"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Daartegenover drukt contrast uit.",
        "ru": "Daartegenover выражает противопоставление.",
        "uk": "Daartegenover виражає протиставлення.",
        "en": "Daartegenover expresses contrast."
      }
    },
    {
      "type": "choice",
      "prompt": "Nachtdiensten zijn niet bepaald bevorderlijk ___ je ritme.",
      "options": [
        "voor",
        "aan",
        "met"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "De vaste combinatie is bevorderlijk voor.",
        "ru": "Устойчивое сочетание — bevorderlijk voor.",
        "uk": "Стале сполучення — bevorderlijk voor.",
        "en": "The fixed combination is bevorderlijk voor."
      }
    },
    {
      "type": "choice",
      "prompt": "Je ritme kan door omstandigheden ___ verstoord.",
      "options": [
        "hebben",
        "worden",
        "doen"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Worden vormt hier de lijdende vorm.",
        "ru": "Worden образует пассив.",
        "uk": "Worden утворює пасив.",
        "en": "Worden forms the passive."
      }
    },
    {
      "type": "choice",
      "prompt": "De meeste mensen zitten tussen de uitersten, ___ de indeling niet absoluut is.",
      "options": [
        "terwijl dat",
        "daarom",
        "waardoor"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Waardoor leidt een gevolgzin in.",
        "ru": "Waardoor вводит следствие.",
        "uk": "Waardoor вводить наслідок.",
        "en": "Waardoor introduces a result clause."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Hij stelt het slapengaan zo lang mogelijk ___ (uitstellen).",
      "answers": [
        "uit"
      ],
      "explanation": {
        "nl": "Uitstellen is scheidbaar.",
        "ru": "Uitstellen — разделяемый глагол.",
        "uk": "Uitstellen — відокремлюване дієслово.",
        "en": "Uitstellen is separable."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Ik bereid ___ voor op de nacht.",
      "answers": [
        "me",
        "mij"
      ],
      "explanation": {
        "nl": "Zich voorbereiden is wederkerend.",
        "ru": "Zich voorbereiden — возвратный глагол.",
        "uk": "Zich voorbereiden — зворотне дієслово.",
        "en": "Zich voorbereiden is reflexive."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: De psycholoog heeft de typen in groepen ___ (onderverdelen).",
      "answers": [
        "onderverdeeld"
      ],
      "explanation": {
        "nl": "Het voltooid deelwoord is onderverdeeld.",
        "ru": "Причастие — onderverdeeld.",
        "uk": "Дієприкметник — onderverdeeld.",
        "en": "The participle is onderverdeeld."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Dat geldt ___ iedereen.",
      "answers": [
        "voor"
      ],
      "explanation": {
        "nl": "De combinatie is gelden voor.",
        "ru": "Сочетание — gelden voor.",
        "uk": "Сполучення — gelden voor.",
        "en": "The combination is gelden voor."
      }
    }
  ],
  "sentences": [
    {
      "type": "model",
      "prompt": "Leg met terwijl twee gelijktijdige processen uit.",
      "answers": [
        "Terwijl ik nog wakker ben, bereidt mijn lichaam zich voor op slaap."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Formuleer een tegenstelling met daartegenover.",
      "answers": [
        "De leeuw staat graag vroeg op; daartegenover staat de wolf, die liever laat opstaat."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Gebruik bevorderlijk voor in een genuanceerde uitspraak.",
      "answers": [
        "Een rustig avondritueel kan bevorderlijk zijn voor de nachtrust."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Maak een passieve zin over verstoring van het ritme.",
      "answers": [
        "Het slaapritme kan door nachtdiensten worden verstoord."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Gebruik technisch gezien om een onderscheid te maken.",
      "answers": [
        "Technisch gezien zegt slaapkwaliteit niet hetzelfde als chronotype."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Gebruik uitstellen en een bijzin.",
      "answers": [
        "Ik stel het slapengaan uit omdat ik nog niet moe ben."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Gebruik waardoor om sociale jetlag uit te leggen.",
      "answers": [
        "Mijn werktijden botsen met mijn natuurlijke ritme, waardoor ik minder slaap krijg."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    }
  ],
  "repeat": [],
  "discussion": [
    "Vat de uitleg over licht en melatonine in eigen woorden samen.",
    "Vergelijk de drie chronotypen zonder de dierennamen te gebruiken.",
    "Waarom is de dolfijn een andere categorie?",
    "Leg uit waarom een vroeg werkrooster niet voor iedereen even prettig is.",
    "Bespreek de voordelen en beperkingen van het indelen van mensen in typen.",
    "Hoe zouden werkgevers rekening kunnen houden met verschillende slaapvoorkeuren? Geef een tegenargument.",
    "Voer een gesprek waarin je iemand uitlegt waarom slaapkwaliteit en slaaptiming verschillen.",
    "Schrijf 100–120 woorden over de spanning tussen biologische voorkeuren en maatschappelijke verplichtingen. Gebruik minstens drie verbindingswoorden."
  ],
  "transcriptAllowed": false,
  "transcriptSummary": "De presentator bespreekt de invloed van licht en duisternis op het slaapritme. Wanneer het donker wordt, krijgt de pijnappelklier via processen in de hersenen een signaal om melatonine te produceren. Volgens de uitleg gaan een stijgende melatoninespiegel, een lagere bloeddruk en een dalende lichaamstemperatuur samen met de voorbereiding van het lichaam op de slaap. Licht van een scherm kan die voorbereiding verstoren; bovendien krijgt de kijker allerlei informatie en visuele prikkels te verwerken.\n\nMensen verschillen in hun natuurlijke voorkeur voor slaap- en waaktijden. Die voorkeur heet een chronotype. Het gaat om een geleidelijke verdeling: sommige mensen zijn uitgesproken ochtendmensen, anderen uitgesproken avondmensen, en de meeste bevinden zich tussen die uitersten. De presentator bespreekt een populaire indeling van een Amerikaanse psycholoog met vier dierennamen.\n\nDe beer staat voor iemand wiens slaap ongeveer het daglicht volgt: rond zonsondergang wordt die persoon slaperig en rond zonsopkomst wordt die wakker. De leeuw verbeeldt een ochtendmens die vroeg actief is en op tijd naar bed gaat. De wolf staat juist voor een avondmens die liever laat naar bed gaat en moeite heeft met vroeg opstaan.\n\nVoor deze drie typen adviseert de presentator zo veel mogelijk rekening te houden met hun natuurlijke slaapritme. Dat is niet altijd haalbaar: een vroege wekker op werkdagen kan vooral voor avondmensen botsen met hun slaapvoorkeur. Dit verschil tussen natuurlijke timing en maatschappelijke verplichtingen wordt sociale jetlag genoemd. Ook nachtdiensten en andere omstandigheden kunnen het ritme tijdelijk verstoren.\n\nDe vierde diernaam, de dolfijn, beschrijft iemand die moeilijk inslaapt en gemakkelijk wakker wordt. De presentator maakt duidelijk dat dit strikt genomen geen chronotype is: de beschrijving gaat over de kwaliteit van de slaap en zegt op zichzelf niets over de timing van de biologische klok."
});

VIDEO_LESSONS.push({
  "id": "solliciteren-goede-indruk",
  "published": true,
  "level": "B2",
  "topic": "work",
  "grammar": [
    "order",
    "past",
    "separable",
    "prepositions",
    "other"
  ],
  "minutes": 55,
  "start": 0,
  "end": 275,
  "youtube": "0Q7n5N1KmEM",
  "title": "Solliciteren – Een goede indruk maken",
  "description": {
    "nl": "B2 begin · Begrijp spontane recruiterstaal en oefen een professioneel sollicitatiegesprek.",
    "ru": "Начальный B2 · Понимайте спонтанную речь рекрутеров и тренируйте профессиональное собеседование.",
    "uk": "Початковий B2 · Розумійте спонтанне мовлення рекрутерів і тренуйте професійну співбесіду.",
    "en": "Early B2 · Understand spontaneous recruiter speech and practise a professional interview."
  },
  "publisher": "YoungCapital",
  "sourceUrl": "https://www.youtube.com/watch?v=0Q7n5N1KmEM",
  "background": {
    "nl": "De sprekers delen persoonlijke voorkeuren en tips. Niet iedere werkgever beoordeelt kandidaten op dezelfde manier.",
    "ru": "Собеседники делятся личными предпочтениями и советами. Не все работодатели оценивают кандидатов одинаково.",
    "uk": "Співрозмовники діляться особистими вподобаннями й порадами. Не всі роботодавці оцінюють кандидатів однаково.",
    "en": "The speakers share personal preferences and tips. Employers do not all assess candidates in the same way."
  },
  "warmup": [
    "Wat maakt een eerste indruk overtuigend?",
    "Welke vragen verwacht je bij een sollicitatiegesprek?",
    "Hoe bereid jij je voor op een onbekende gesprekspartner?",
    "Welke eigenschappen zijn belangrijk in jouw gewenste functie?",
    "Wat is het verschil tussen zelfverzekerd en arrogant overkomen?"
  ],
  "vocabulary": [
    {
      "term": "zeker van je zaak zijn",
      "meanings": {
        "nl": "zelfverzekerd zijn",
        "ru": "быть уверенным в себе",
        "uk": "бути впевненим у собі",
        "en": "be confident"
      },
      "example": "Tijdens het gesprek kwam zij zeker van haar zaak over."
    },
    {
      "term": "een goede indruk maken",
      "meanings": {
        "nl": "positief overkomen",
        "ru": "производить хорошее впечатление",
        "uk": "справляти гарне враження",
        "en": "make a good impression"
      },
      "example": "Met een duidelijk antwoord maak je een goede indruk."
    },
    {
      "term": "de gezichtsuitdrukking",
      "meanings": {
        "nl": "wat je gezicht laat zien",
        "ru": "выражение лица",
        "uk": "вираз обличчя",
        "en": "facial expression"
      },
      "example": "Zijn gezichtsuitdrukking was vriendelijk."
    },
    {
      "term": "verzorgd eruitzien",
      "meanings": {
        "nl": "een nette uitstraling hebben",
        "ru": "выглядеть опрятно",
        "uk": "мати охайний вигляд",
        "en": "look well-groomed"
      },
      "example": "Voor het gesprek wil ik er verzorgd uitzien."
    },
    {
      "term": "de houding",
      "meanings": {
        "nl": "manier waarop je zit of je gedraagt",
        "ru": "поза, манера поведения",
        "uk": "поза, манера поведінки",
        "en": "posture, attitude"
      },
      "example": "Een actieve houding toont betrokkenheid."
    },
    {
      "term": "enthousiasme tonen",
      "meanings": {
        "nl": "laten merken dat je gemotiveerd bent",
        "ru": "проявлять энтузиазм",
        "uk": "виявляти ентузіазм",
        "en": "show enthusiasm"
      },
      "example": "Zij toont enthousiasme voor de functie."
    },
    {
      "term": "het minpunt",
      "meanings": {
        "nl": "een minder sterke eigenschap",
        "ru": "слабая сторона, недостаток",
        "uk": "слабка сторона, недолік",
        "en": "weak point"
      },
      "example": "Iedere kandidaat heeft minpunten."
    },
    {
      "term": "sociaal wenselijk",
      "meanings": {
        "nl": "afgestemd op wat anderen graag horen",
        "ru": "социально одобряемый",
        "uk": "соціально схвалюваний",
        "en": "socially desirable"
      },
      "example": "Een sociaal wenselijk antwoord is niet altijd oprecht."
    },
    {
      "term": "het ontwikkelpunt",
      "meanings": {
        "nl": "eigenschap waaraan je nog wilt werken",
        "ru": "направление для развития",
        "uk": "напрям розвитку",
        "en": "area for improvement"
      },
      "example": "Mijn ontwikkelpunt is beter plannen."
    },
    {
      "term": "meemaken",
      "meanings": {
        "nl": "iets ervaren",
        "ru": "переживать, сталкиваться",
        "uk": "переживати, стикатися",
        "en": "experience"
      },
      "example": "Dat heb ik tijdens mijn stage meegemaakt."
    },
    {
      "term": "beoordelen op",
      "meanings": {
        "nl": "evalueren aan de hand van een criterium",
        "ru": "оценивать по",
        "uk": "оцінювати за",
        "en": "assess on"
      },
      "example": "De werkgever beoordeelt kandidaten op hun vaardigheden."
    },
    {
      "term": "bespreekbaar maken",
      "meanings": {
        "nl": "ervoor zorgen dat iets openlijk besproken kan worden",
        "ru": "открыто поднять вопрос",
        "uk": "відкрито порушити питання",
        "en": "make open to discussion"
      },
      "example": "Ik wil mijn onzekerheid bespreekbaar maken."
    },
    {
      "term": "iemand laten uitspreken",
      "meanings": {
        "nl": "wachten tot iemand klaar is met praten",
        "ru": "дать человеку договорить",
        "uk": "дати людині договорити",
        "en": "let someone finish speaking"
      },
      "example": "Laat je gesprekspartner uitspreken."
    },
    {
      "term": "bij de kern blijven",
      "meanings": {
        "nl": "je beperken tot het belangrijkste",
        "ru": "придерживаться сути",
        "uk": "дотримуватися суті",
        "en": "stick to the point"
      },
      "example": "Probeer bij de kern te blijven."
    },
    {
      "term": "de harde eis",
      "meanings": {
        "nl": "voorwaarde waaraan je verplicht moet voldoen",
        "ru": "обязательное требование",
        "uk": "обов’язкова вимога",
        "en": "mandatory requirement"
      },
      "example": "Een rijbewijs is hier een harde eis."
    },
    {
      "term": "uitweiden over",
      "meanings": {
        "nl": "lang en uitvoerig over iets praten",
        "ru": "подробно распространяться о",
        "uk": "докладно розповідати про",
        "en": "elaborate on"
      },
      "example": "Hij weidde te lang uit over zijn vorige baan."
    },
    {
      "term": "lukraak",
      "meanings": {
        "nl": "zonder duidelijk plan of selectie",
        "ru": "наугад, бессистемно",
        "uk": "навмання, безсистемно",
        "en": "at random"
      },
      "example": "Beantwoord de vragen niet lukraak."
    },
    {
      "term": "aan de hand van",
      "meanings": {
        "nl": "met behulp van iets als voorbeeld",
        "ru": "на основе, с помощью",
        "uk": "на основі, за допомогою",
        "en": "using, based on"
      },
      "example": "Ik licht mijn ervaring toe aan de hand van een voorbeeld."
    },
    {
      "term": "de pitch",
      "meanings": {
        "nl": "korte overtuigende presentatie",
        "ru": "краткая самопрезентация",
        "uk": "коротка самопрезентація",
        "en": "short persuasive presentation"
      },
      "example": "Mijn pitch duurt ongeveer een minuut."
    },
    {
      "term": "ergens voor staan",
      "meanings": {
        "nl": "bepaalde waarden vertegenwoordigen",
        "ru": "отстаивать определённые ценности",
        "uk": "відстоювати певні цінності",
        "en": "stand for something"
      },
      "example": "Ik sta voor betrouwbaarheid en samenwerking."
    }
  ],
  "questions": [
    {
      "type": "choice",
      "prompt": "Wat valt de recruiters bij de kennismaking op?",
      "options": [
        "Vooral het diploma",
        "De begroeting en de uitstraling",
        "Het salarisvoorstel"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Ze letten op non-verbaal gedrag en begroeting.",
        "ru": "Они обращают внимание на невербальное поведение и приветствие.",
        "uk": "Вони звертають увагу на невербальну поведінку та привітання.",
        "en": "They notice nonverbal behavior and greetings."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat missen recruiters soms als een kandidaat alleen zegt dat hij een intake heeft?",
      "options": [
        "Een duidelijke introductie met zijn naam",
        "Een schriftelijke test",
        "Een salarisindicatie"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Ze willen weten wie de kandidaat is.",
        "ru": "Они хотят знать, кто кандидат.",
        "uk": "Вони хочуть знати, хто кандидат.",
        "en": "They want to know who the candidate is."
      }
    },
    {
      "type": "choice",
      "prompt": "Welke houding wordt tijdens het gesprek aangeraden?",
      "options": [
        "Achteroverleunen en wegkijken",
        "Zo weinig mogelijk reageren",
        "Actief zitten en aandacht tonen"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "De sprekers waarderen betrokkenheid.",
        "ru": "Собеседники ценят вовлечённость.",
        "uk": "Співрозмовники цінують залученість.",
        "en": "The speakers value engagement."
      }
    },
    {
      "type": "choice",
      "prompt": "Waarom raden ze standaardantwoorden over zwakke punten af?",
      "options": [
        "Omdat zwakke punten nooit genoemd mogen worden",
        "Omdat ze liever echte ontwikkelpunten en een verbeterplan horen",
        "Omdat alleen positieve eigenschappen tellen"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Oprechtheid en ontwikkeling zijn belangrijk in hun advies.",
        "ru": "В их совете важны искренность и развитие.",
        "uk": "У їхній пораді важливі щирість і розвиток.",
        "en": "Their advice emphasizes honesty and development."
      }
    },
    {
      "type": "choice",
      "prompt": "Welke voorbereiding ontbreekt bij een kandidaat die niets over de werkgever weet?",
      "options": [
        "Onderzoek naar het bedrijf",
        "Een nieuwe outfit",
        "Een route naar huis"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "De kandidaat hoort zich in het bedrijf te verdiepen.",
        "ru": "Кандидату стоит изучить компанию.",
        "uk": "Кандидату варто вивчити компанію.",
        "en": "The candidate should research the company."
      }
    },
    {
      "type": "choice",
      "prompt": "Hoe beoordelen de sprekers zenuwachtigheid?",
      "options": [
        "Altijd als reden voor afwijzing",
        "Nooit als relevant",
        "Afhankelijk van de functie en de situatie"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Bij functies met veel nieuwe contacten kan het relevant zijn.",
        "ru": "Для работы с множеством новых контактов это может иметь значение.",
        "uk": "Для роботи з багатьма новими контактами це може мати значення.",
        "en": "It can matter in roles involving many new contacts."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat adviseren ze een enthousiaste kandidaat tijdens het luisteren?",
      "options": [
        "De recruiter laten uitpraten",
        "Meteen antwoorden voordat de vraag klaar is",
        "Alle voorbereide antwoorden achter elkaar geven"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "De recruiter moet zijn vraag kunnen afmaken.",
        "ru": "Рекрутер должен иметь возможность закончить вопрос.",
        "uk": "Рекрутер повинен мати змогу завершити запитання.",
        "en": "The recruiter should be able to finish the question."
      }
    },
    {
      "type": "choice",
      "prompt": "Welke indruk kan een lang, onsamenhangend antwoord wekken?",
      "options": [
        "Dat de kandidaat de functie al heeft",
        "Dat de kandidaat zich mogelijk niet heeft voorbereid",
        "Dat de kandidaat zeker geschikt is"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Uitweiden zonder focus kan onvoorbereid overkomen.",
        "ru": "Многословный ответ без сути может создать впечатление неподготовленности.",
        "uk": "Багатослівна відповідь без суті може створити враження непідготовленості.",
        "en": "Unfocused elaboration can suggest poor preparation."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat is een creatieve manier om jezelf te presenteren die in de video wordt genoemd?",
      "options": [
        "Een lied zingen",
        "Een contract meenemen",
        "Een passend voorwerp meenemen en toelichten"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Een voorwerp kan als aanleiding dienen om iets over jezelf te vertellen.",
        "ru": "Предмет может помочь рассказать о себе.",
        "uk": "Предмет може допомогти розповісти про себе.",
        "en": "An object can prompt a personal introduction."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat hoort volgens de sprekers in een korte pitch?",
      "options": [
        "Sterke kanten, waarden en wat je zoekt in een functie",
        "Alle details van je privéleven",
        "Alleen je naam en leeftijd"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Een pitch geeft snel inzicht in wie je bent en wat je belangrijk vindt.",
        "ru": "Самопрезентация кратко показывает, кто вы и что для вас важно.",
        "uk": "Самопрезентація стисло показує, хто ви й що для вас важливо.",
        "en": "A pitch briefly conveys who you are and what matters to you."
      }
    }
  ],
  "review": [
    {
      "type": "choice",
      "prompt": "Wat betekent 'zeker van je zaak zijn'?",
      "options": [
        "zelfverzekerd zijn",
        "afgestemd op wat anderen graag horen",
        "je beperken tot het belangrijkste"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "zeker van je zaak zijn: zelfverzekerd zijn.",
        "ru": "zeker van je zaak zijn — быть уверенным в себе.",
        "uk": "zeker van je zaak zijn — бути впевненим у собі.",
        "en": "zeker van je zaak zijn — be confident."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'een goede indruk maken'?",
      "options": [
        "eigenschap waaraan je nog wilt werken",
        "voorwaarde waaraan je verplicht moet voldoen",
        "positief overkomen"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "een goede indruk maken: positief overkomen.",
        "ru": "een goede indruk maken — производить хорошее впечатление.",
        "uk": "een goede indruk maken — справляти гарне враження.",
        "en": "een goede indruk maken — make a good impression."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'de gezichtsuitdrukking'?",
      "options": [
        "lang en uitvoerig over iets praten",
        "wat je gezicht laat zien",
        "iets ervaren"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "de gezichtsuitdrukking: wat je gezicht laat zien.",
        "ru": "de gezichtsuitdrukking — выражение лица.",
        "uk": "de gezichtsuitdrukking — вираз обличчя.",
        "en": "de gezichtsuitdrukking — facial expression."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf de geleerde term: een nette uitstraling hebben.",
      "answers": [
        "verzorgd eruitzien"
      ],
      "explanation": {
        "nl": "verzorgd eruitzien: een nette uitstraling hebben.",
        "ru": "verzorgd eruitzien — выглядеть опрятно.",
        "uk": "verzorgd eruitzien — мати охайний вигляд.",
        "en": "verzorgd eruitzien — look well-groomed."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf de geleerde term: manier waarop je zit of je gedraagt.",
      "answers": [
        "de houding",
        "houding"
      ],
      "explanation": {
        "nl": "de houding: manier waarop je zit of je gedraagt.",
        "ru": "de houding — поза, манера поведения.",
        "uk": "de houding — поза, манера поведінки.",
        "en": "de houding — posture, attitude."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'enthousiasme tonen'?",
      "options": [
        "korte overtuigende presentatie",
        "laten merken dat je gemotiveerd bent",
        "wachten tot iemand klaar is met praten"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "enthousiasme tonen: laten merken dat je gemotiveerd bent.",
        "ru": "enthousiasme tonen — проявлять энтузиазм.",
        "uk": "enthousiasme tonen — виявляти ентузіазм.",
        "en": "enthousiasme tonen — show enthusiasm."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'het minpunt'?",
      "options": [
        "een minder sterke eigenschap",
        "je beperken tot het belangrijkste",
        "bepaalde waarden vertegenwoordigen"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "het minpunt: een minder sterke eigenschap.",
        "ru": "het minpunt — слабая сторона, недостаток.",
        "uk": "het minpunt — слабка сторона, недолік.",
        "en": "het minpunt — weak point."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'sociaal wenselijk'?",
      "options": [
        "voorwaarde waaraan je verplicht moet voldoen",
        "zelfverzekerd zijn",
        "afgestemd op wat anderen graag horen"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "sociaal wenselijk: afgestemd op wat anderen graag horen.",
        "ru": "sociaal wenselijk — социально одобряемый.",
        "uk": "sociaal wenselijk — соціально схвалюваний.",
        "en": "sociaal wenselijk — socially desirable."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf de geleerde term: eigenschap waaraan je nog wilt werken.",
      "answers": [
        "het ontwikkelpunt",
        "ontwikkelpunt"
      ],
      "explanation": {
        "nl": "het ontwikkelpunt: eigenschap waaraan je nog wilt werken.",
        "ru": "het ontwikkelpunt — направление для развития.",
        "uk": "het ontwikkelpunt — напрям розвитку.",
        "en": "het ontwikkelpunt — area for improvement."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf de geleerde term: iets ervaren.",
      "answers": [
        "meemaken"
      ],
      "explanation": {
        "nl": "meemaken: iets ervaren.",
        "ru": "meemaken — переживать, сталкиваться.",
        "uk": "meemaken — переживати, стикатися.",
        "en": "meemaken — experience."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'beoordelen op'?",
      "options": [
        "met behulp van iets als voorbeeld",
        "een nette uitstraling hebben",
        "evalueren aan de hand van een criterium"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "beoordelen op: evalueren aan de hand van een criterium.",
        "ru": "beoordelen op — оценивать по.",
        "uk": "beoordelen op — оцінювати за.",
        "en": "beoordelen op — assess on."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'bespreekbaar maken'?",
      "options": [
        "manier waarop je zit of je gedraagt",
        "ervoor zorgen dat iets openlijk besproken kan worden",
        "korte overtuigende presentatie"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "bespreekbaar maken: ervoor zorgen dat iets openlijk besproken kan worden.",
        "ru": "bespreekbaar maken — открыто поднять вопрос.",
        "uk": "bespreekbaar maken — відкрито порушити питання.",
        "en": "bespreekbaar maken — make open to discussion."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'iemand laten uitspreken'?",
      "options": [
        "wachten tot iemand klaar is met praten",
        "bepaalde waarden vertegenwoordigen",
        "laten merken dat je gemotiveerd bent"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "iemand laten uitspreken: wachten tot iemand klaar is met praten.",
        "ru": "iemand laten uitspreken — дать человеку договорить.",
        "uk": "iemand laten uitspreken — дати людині договорити.",
        "en": "iemand laten uitspreken — let someone finish speaking."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf de geleerde term: je beperken tot het belangrijkste.",
      "answers": [
        "bij de kern blijven"
      ],
      "explanation": {
        "nl": "bij de kern blijven: je beperken tot het belangrijkste.",
        "ru": "bij de kern blijven — придерживаться сути.",
        "uk": "bij de kern blijven — дотримуватися суті.",
        "en": "bij de kern blijven — stick to the point."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf de geleerde term: voorwaarde waaraan je verplicht moet voldoen.",
      "answers": [
        "de harde eis",
        "harde eis"
      ],
      "explanation": {
        "nl": "de harde eis: voorwaarde waaraan je verplicht moet voldoen.",
        "ru": "de harde eis — обязательное требование.",
        "uk": "de harde eis — обов’язкова вимога.",
        "en": "de harde eis — mandatory requirement."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'uitweiden over'?",
      "options": [
        "lang en uitvoerig over iets praten",
        "wat je gezicht laat zien",
        "eigenschap waaraan je nog wilt werken"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "uitweiden over: lang en uitvoerig over iets praten.",
        "ru": "uitweiden over — подробно распространяться о.",
        "uk": "uitweiden over — докладно розповідати про.",
        "en": "uitweiden over — elaborate on."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'lukraak'?",
      "options": [
        "een nette uitstraling hebben",
        "iets ervaren",
        "zonder duidelijk plan of selectie"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "lukraak: zonder duidelijk plan of selectie.",
        "ru": "lukraak — наугад, бессистемно.",
        "uk": "lukraak — навмання, безсистемно.",
        "en": "lukraak — at random."
      }
    },
    {
      "type": "choice",
      "prompt": "Wat betekent 'aan de hand van'?",
      "options": [
        "evalueren aan de hand van een criterium",
        "met behulp van iets als voorbeeld",
        "manier waarop je zit of je gedraagt"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "aan de hand van: met behulp van iets als voorbeeld.",
        "ru": "aan de hand van — на основе, с помощью.",
        "uk": "aan de hand van — на основі, за допомогою.",
        "en": "aan de hand van — using, based on."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf de geleerde term: korte overtuigende presentatie.",
      "answers": [
        "de pitch",
        "pitch"
      ],
      "explanation": {
        "nl": "de pitch: korte overtuigende presentatie.",
        "ru": "de pitch — краткая самопрезентация.",
        "uk": "de pitch — коротка самопрезентація.",
        "en": "de pitch — short persuasive presentation."
      }
    },
    {
      "type": "input",
      "prompt": "Schrijf de geleerde term: bepaalde waarden vertegenwoordigen.",
      "answers": [
        "ergens voor staan"
      ],
      "explanation": {
        "nl": "ergens voor staan: bepaalde waarden vertegenwoordigen.",
        "ru": "ergens voor staan — отстаивать определённые ценности.",
        "uk": "ergens voor staan — відстоювати певні цінності.",
        "en": "ergens voor staan — stand for something."
      }
    }
  ],
  "grammarExercises": [
    {
      "type": "choice",
      "prompt": "Ik solliciteer ___ de functie van planner.",
      "options": [
        "naar",
        "met",
        "bij"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "Solliciteren naar een functie; bij een bedrijf.",
        "ru": "Solliciteren naar — на должность; bij — в компанию.",
        "uk": "Solliciteren naar — на посаду; bij — у компанію.",
        "en": "Apply for a role (naar); at a company (bij)."
      }
    },
    {
      "type": "choice",
      "prompt": "Ik weet niet precies ___.",
      "options": [
        "waar staat het bedrijf voor",
        "waar het bedrijf voor staat",
        "waarvoor staat het bedrijf"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "In een indirecte vraag staat de persoonsvorm achteraan.",
        "ru": "В косвенном вопросе глагол стоит в конце.",
        "uk": "У непрямому запитанні дієслово стоїть наприкінці.",
        "en": "In an indirect question the finite verb goes at the end."
      }
    },
    {
      "type": "choice",
      "prompt": "Als ik meer ervaring had, ___ ik minder zenuwachtig zijn.",
      "options": [
        "ben",
        "heb",
        "zou"
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "Zou drukt een hypothetische situatie uit.",
        "ru": "Zou выражает гипотетическую ситуацию.",
        "uk": "Zou виражає гіпотетичну ситуацію.",
        "en": "Zou expresses a hypothetical situation."
      }
    },
    {
      "type": "choice",
      "prompt": "Kandidaten worden ___ hun ervaring beoordeeld.",
      "options": [
        "op",
        "aan",
        "naar"
      ],
      "correct": [
        0
      ],
      "explanation": {
        "nl": "De vaste combinatie is beoordelen op.",
        "ru": "Устойчивое сочетание — beoordelen op.",
        "uk": "Стале сполучення — beoordelen op.",
        "en": "The fixed combination is beoordelen op."
      }
    },
    {
      "type": "choice",
      "prompt": "Dit is een vaardigheid ___ ik nog wil werken.",
      "options": [
        "waarmee",
        "waaraan",
        "waarover"
      ],
      "correct": [
        1
      ],
      "explanation": {
        "nl": "Werken aan iets wordt waaraan in een betrekkelijke bijzin.",
        "ru": "Werken aan превращается в waaraan в относительном придаточном.",
        "uk": "Werken aan перетворюється на waaraan у відносному підрядному.",
        "en": "Werken aan becomes waaraan in a relative clause."
      }
    },
    {
      "type": "choice",
      "prompt": "Welke formulering past het best in een professioneel gesprek?",
      "options": [
        "Ik ben vet blij met die job.",
        "Die baan lijkt me echt chill.",
        "Ik ben erg enthousiast over deze functie."
      ],
      "correct": [
        2
      ],
      "explanation": {
        "nl": "De derde zin is professioneel en neutraal.",
        "ru": "Третья фраза профессиональна и нейтральна.",
        "uk": "Третя фраза професійна й нейтральна.",
        "en": "The third sentence is professional and neutral."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Laat de recruiter zijn vraag ___ (afmaken).",
      "answers": [
        "afmaken"
      ],
      "explanation": {
        "nl": "Na laten staat een infinitief zonder te.",
        "ru": "После laten — инфинитив без te.",
        "uk": "Після laten — інфінітив без te.",
        "en": "Laten takes a bare infinitive."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Ik heb me goed ___ op het gesprek (voorbereiden).",
      "answers": [
        "voorbereid"
      ],
      "explanation": {
        "nl": "Het voltooid deelwoord is voorbereid.",
        "ru": "Причастие — voorbereid.",
        "uk": "Дієприкметник — voorbereid.",
        "en": "The past participle is voorbereid."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Zij is vorige week ___ (aannemen).",
      "answers": [
        "aangenomen"
      ],
      "explanation": {
        "nl": "Aangenomen is het voltooid deelwoord.",
        "ru": "Aangenomen — причастие.",
        "uk": "Aangenomen — дієприкметник.",
        "en": "Aangenomen is the past participle."
      }
    },
    {
      "type": "input",
      "prompt": "Vul in: Ik ben sterk ___ het organiseren van activiteiten.",
      "answers": [
        "in"
      ],
      "explanation": {
        "nl": "De combinatie is sterk in.",
        "ru": "Сочетание — sterk in.",
        "uk": "Сполучення — sterk in.",
        "en": "The combination is sterk in."
      }
    }
  ],
  "sentences": [
    {
      "type": "model",
      "prompt": "Maak een professionele variant van: Ik ben vet blij met deze kans.",
      "answers": [
        "Ik ben erg enthousiast over deze mogelijkheid."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Benoem een ontwikkelpunt en geef een concrete verbeteractie.",
      "answers": [
        "Ik vind prioriteiten stellen soms lastig. Daarom maak ik dagelijks een planning."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Gebruik aan de hand van om een vaardigheid toe te lichten.",
      "answers": [
        "Ik licht mijn organisatietalent graag toe aan de hand van een stagevoorbeeld."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Formuleer een beleefde vraag om verduidelijking.",
      "answers": [
        "Zou u kunnen toelichten wat u precies met die verantwoordelijkheid bedoelt?"
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Gebruik een indirecte vraag met waar ... voor.",
      "answers": [
        "Ik wil graag weten waar uw organisatie voor staat."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Leg uit waarom je geschikt bent met een concreet voorbeeld.",
      "answers": [
        "Ik kan goed samenwerken; tijdens mijn stage stemde ik dagelijks taken af met collega's."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    },
    {
      "type": "model",
      "prompt": "Reageer professioneel als je zenuwachtig bent.",
      "answers": [
        "Ik vind dit gesprek spannend omdat de functie mij erg aanspreekt, maar ik vertel graag meer over mijn ervaring."
      ],
      "explanation": {
        "nl": "Vergelijk met het voorbeeld.",
        "ru": "Сравните с примером.",
        "uk": "Порівняйте з прикладом.",
        "en": "Compare with the example."
      }
    }
  ],
  "repeat": [],
  "discussion": [
    "Vat drie adviezen samen en leg uit welk advies je het nuttigst vindt.",
    "Speel een kennismaking tussen recruiter en kandidaat; wissel daarna van rol.",
    "Beantwoord de vraag naar je zwakke punten met een concreet verbeterplan.",
    "Bespreek of oogcontact altijd een betrouwbaar teken van zelfvertrouwen is.",
    "Kies een voorwerp dat bij je past en presenteer jezelf ermee.",
    "Bedenk drie inhoudelijke vragen die je aan een werkgever kunt stellen.",
    "Houd een pitch van maximaal één minuut: sterke kanten, waarden en motivatie.",
    "Schrijf 100–120 woorden als voorbereiding op een sollicitatie: motivatie, ervaring, ontwikkelpunt en vragen aan de werkgever."
  ],
  "transcriptAllowed": false,
  "transcriptSummary": "0:00–1:15 — De recruiters bespreken de eerste kennismaking. Zij letten onder meer op de manier waarop iemand binnenkomt, zich voorstelt en contact maakt. Een vriendelijke uitstraling, een duidelijke begroeting en een verzorgde presentatie worden gewaardeerd.\n\n1:16–2:39 — Tijdens het gesprek vinden de sprekers enthousiasme en een betrokken houding belangrijk. Ze geven voorbeelden van gedrag dat bij hen minder goed overkomt, zoals onvoldoende kennis van de organisatie, een telefoongesprek aannemen of te laat arriveren. Bij vragen over zwakke kanten horen zij liever een oprecht ontwikkelpunt met een plan om eraan te werken dan een ingestudeerd antwoord.\n\n2:40–3:03 — Zenuwachtigheid hoeft volgens de sprekers niet automatisch negatief te zijn. De relevantie hangt mede af van de functie. Bij werk waarbij iemand voortdurend nieuwe contacten moet leggen, kan het zinvol zijn onzekerheid te bespreken.\n\n3:04–4:20 — Een goed gesprek vraagt om evenwicht tussen luisteren en spreken. Kandidaten kunnen zich voorbereiden op verwachte vragen, helder antwoorden en om uitleg vragen wanneer iets onduidelijk is. Een passend voorwerp kan helpen om persoonlijke eigenschappen te illustreren. Ook adviseren de recruiters een korte zelfpresentatie te oefenen waarin sterke kanten, waarden en wensen voor de functie centraal staan."
});
