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
  "transcriptSummary": "0:00–0:35 — Op het Marineterrein in Amsterdam is voor de tweede keer een buurtcamping georganiseerd. Er is ruimte voor 55 tenten. Bezoekers vertellen over hun eerste nacht en het buiten zijn.\n\n0:35–1:04 — De deelnemers ontbijten samen. Ondanks een ongunstige weersverwachting is het zonnig en staan er activiteiten op het programma.\n\n1:04–1:30 — Het Amsterdamse initiatief begon tien jaar eerder om mensen met verschillende achtergronden samen te brengen. Sommige bezoekers ontdekken dat ze vlak bij elkaar wonen, hoewel ze elkaar nog niet kennen. Ook romantische contacten komen voor.\n\n1:30–2:05 — Kinderen vertellen over nieuwe vriendinnen. Andere bezoekers willen buiten ontspannen en met mensen praten. Er zijn ook activiteiten rond eten, waaronder pizza en marshmallows."
});
