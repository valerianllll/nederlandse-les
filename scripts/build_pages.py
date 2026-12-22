"""Generate crawlable, localized entry and methodology pages."""
from pathlib import Path
from html import escape as e
import json
ROOT=Path(__file__).resolve().parents[1]
SITE='https://valerianllll.github.io/nederlandse-les/'
D={
'ru':dict(locale='ru_RU',name='Русский',title='Узнайте свой уровень нидерландского. Поймите, что учить дальше.',audience_title='Кому подходит тест',audience=['Тем, кто самостоятельно изучает нидерландский.', 'Тем, кто занимается с преподавателем.', 'Тем, кто готовится к экзаменам NT2 или inburgering.', 'Тем, кто хочет определить слабые места и выбрать, что учить дальше.'],cta='До 60 минут · Бесплатно · Без регистрации',desc='Узнайте уровень нидерландского A1–B2 и что учить дальше. Бесплатный адаптивный NT2-тест с разбором ошибок, правилами и рекомендациями. Без регистрации.',about='О тесте и методологии',demo='Посмотреть пример отчёта',start='Открыть тест',loading='Загружаем интерактивный тест…',error='Не удалось загрузить тест. Обновите страницу.',js='Для прохождения теста нужен JavaScript. Методология доступна без него.',language='Язык интерфейса',facts=['4 компетенции: грамматика, лексика, чтение и аудирование','До 60 минут · 20 заданий на уровень','Подробный разбор ошибок на четырёх языках'],sections=[
('Зачем нужен этот тест','Nederlandse Les помогает не только оценить текущий уровень нидерландского, но и понять, почему возникают ошибки и какие темы стоит повторить. Тест бесплатный и не требует регистрации.'),
('Кому подходит тест','Тем, кто самостоятельно изучает нидерландский. Тем, кто занимается с преподавателем. Тем, кто готовится к экзаменам NT2 или inburgering. Тем, кто хочет определить слабые места и выбрать, что учить дальше.'),
('Как устроена диагностика','Тест начинается с A1 и последовательно проверяет уровни до B2. Каждый уровень включает 20 заданий: 6 по грамматике, 6 по лексике, 4 по чтению и 4 по аудированию. На активное прохождение отводится до 60 минут, включая повторную попытку. Аудио можно слушать неограниченно.'),
('Как определяется уровень','75% и выше — переход к следующему уровню; 50–74% — одна повторная попытка с другим вариантом; ниже 50% — завершение. Если при повторной попытке результат ниже 75%, тест заканчивается. Итоговый уровень — самый высокий полностью пройденный уровень, а при незавершённых заданиях оценка может быть неопределённой.'),
('Задания и варианты','Банк содержит 240 заданий: четыре уровня, по три варианта из 20 заданий. Варианты проверяют одни и те же темы с изменёнными формулировками, чтобы повторная попытка не сводилась к узнаванию ответов. Все 240 заданий не предлагаются за одно прохождение. Варианты не проходили статистическую проверку на эквивалентность.'),
('Что показывает отчёт','Персональный отчёт показывает результаты по уровням и проверяемым компетенциям. Для ошибок приводятся ваш и правильный ответы, объяснение правила или стратегии и примеры. Вы получаете рекомендации по конкретным грамматическим и лексическим темам и другим направлениям практики. Диаграммы используют последнюю попытку на каждом уровне. Если по теме мало заданий, вывод предварительный.'),
('Границы оценки','Это учебная диагностика, а не официальный экзамен или сертификат NT2. Говорение и письмо здесь не оцениваются; для полной оценки языка нужны отдельные задания.'),
('Прогресс и статистика','Прогресс хранится в браузере на вашем устройстве. Для теста регистрация не нужна. Отправка хода прохождения и результатов для общей статистики добровольна: мы не запрашиваем имя или контакты. Демонстрационный отчёт содержит вымышленные ответы и не отправляет статистику.'),
('Личный словарь и тренировки','Из разбора ошибок можно сохранить полезные слова и выражения, а также добавить свои. Словарь и тренировки бесплатны и хранятся только в браузере на вашем устройстве; они не отправляются в статистику теста. При новом тесте словарь сохраняется.'),
('О Nederlandse Les','Подход проекта — объяснять, почему ответ правильный, связывать ошибки с конкретными темами и давать практические ориентиры для дальнейшего обучения.')]),
'nl':dict(locale='nl_NL',name='Nederlands',title='Ontdek je niveau Nederlands. Zie wat je verder kunt oefenen.',audience_title='Voor wie is de test?',audience=['Je leert zelfstandig Nederlands.', 'Je volgt Nederlandse les bij een docent.', 'Je bereidt je voor op een NT2- of inburgeringsexamen.', 'Je wilt je zwakke punten ontdekken en gericht verder leren.'],cta='Tot 60 minuten · Gratis · Geen account nodig',desc='Ontdek je niveau Nederlands A1–B2 en wat je verder kunt oefenen. Gratis adaptieve NT2-test met foutenanalyse, uitleg en aanbevelingen, zonder account.',about='Over de test en methode',demo='Bekijk een voorbeeldrapport',start='Open de test',loading='De interactieve test wordt geladen…',error='De test kon niet worden geladen. Vernieuw de pagina.',js='JavaScript is nodig om de test te maken. De uitleg over de methode is zonder JavaScript beschikbaar.',language='Interfacetaal',facts=['4 vaardigheden: grammatica, woordenschat, lezen en luisteren','Tot 60 minuten · 20 vragen per niveau','Uitgebreide foutenanalyse in vier talen'],sections=[
('Waarom deze test?','Nederlandse Les helpt je niet alleen je huidige niveau in te schatten, maar ook te begrijpen waarom je fouten maakt en welke onderwerpen je verder kunt oefenen. De test is gratis en je hebt geen account nodig.'),
('Voor wie is de test?','Je leert zelfstandig Nederlands. Je volgt Nederlandse les bij een docent. Je bereidt je voor op een NT2- of inburgeringsexamen. Je wilt je zwakke punten ontdekken en gericht verder leren.'),
('Hoe werkt de test?','Je begint bij A1 en doorloopt de niveaus tot B2. Elk niveau heeft 20 vragen: 6 grammatica, 6 woordenschat, 4 lezen en 4 luisteren. Je hebt maximaal 60 minuten actieve testtijd, inclusief een eventuele herkansing. Je mag de audio zo vaak beluisteren als je wilt.'),
('Hoe wordt het niveau bepaald?','75% of hoger: door naar het volgende niveau; 50–74%: één herkansing met een andere variant; lager dan 50%: einde van de test. Bij een herkansing onder 75% stopt de test. Het hoogste volledig behaalde niveau is het resultaat. Bij een onvolledige test kan het niveau onbepaald zijn.'),
('Vragen en varianten','De vragenbank bevat 240 vragen: vier niveaus met drie varianten van 20 vragen. De varianten toetsen dezelfde onderwerpen met aangepaste formuleringen, zodat een nieuwe poging niet alleen op herkenning berust. Je krijgt niet alle 240 vragen in één test. De statistische gelijkwaardigheid is niet onderzocht.'),
('Wat staat in het rapport?','Het persoonlijke rapport toont je resultaten per niveau en per getoetst onderdeel. Bij fouten zie je jouw antwoord, het juiste antwoord, een uitleg met een taalregel of leerstrategie en voorbeelden. Je krijgt aanbevelingen voor concrete grammatica- en woordenschatonderwerpen en andere oefenpunten. De grafieken gebruiken de laatste poging per niveau. Bij weinig vragen is een conclusie slechts een aanwijzing.'),
('Grenzen van de beoordeling','Dit is een diagnostisch leermiddel, geen officieel NT2-examen of certificaat. Spreken en schrijven worden niet beoordeeld; daarvoor zijn aparte opdrachten nodig.'),
('Voortgang en statistiek','Je voortgang wordt in de browser op je apparaat bewaard. Een account is niet nodig. Het delen van voortgang en resultaten voor algemene statistiek is vrijwillig; we vragen geen naam of contactgegevens. Het voorbeeldrapport gebruikt fictieve antwoorden en stuurt geen statistieken.'),
('Woordenlijst en oefeningen','Bewaar bruikbare woorden en uitdrukkingen uit je foutenanalyse of voeg zelf woorden toe. De woordenlijst en oefeningen zijn gratis en blijven lokaal in de browser op je apparaat; ze worden niet meegestuurd met de teststatistieken. Je woordenlijst blijft behouden als je de test opnieuw maakt.'),
('Over Nederlandse Les','Het project maakt duidelijk waarom een antwoord juist is, koppelt fouten aan concrete onderwerpen en geeft praktische aanwijzingen om verder te leren.')]),
'uk':dict(locale='uk_UA',name='Українська',title='Дізнайтеся свій рівень нідерландської. Зрозумійте, що вчити далі.',audience_title='Кому підходить тест',audience=['Тим, хто самостійно вивчає нідерландську.', 'Тим, хто навчається з викладачем.', 'Тим, хто готується до іспитів NT2 або inburgering.', 'Тим, хто хоче визначити слабкі місця й обрати, що вчити далі.'],cta='До 60 хвилин · Безкоштовно · Без реєстрації',desc='Дізнайтеся рівень нідерландської A1–B2 і що вчити далі. Безкоштовний адаптивний NT2-тест із розбором помилок, правилами й рекомендаціями. Без реєстрації.',about='Про тест і методологію',demo='Переглянути приклад звіту',start='Відкрити тест',loading='Завантажуємо інтерактивний тест…',error='Не вдалося завантажити тест. Оновіть сторінку.',js='Для проходження тесту потрібен JavaScript. Методологія доступна без нього.',language='Мова інтерфейсу',facts=['4 компетенції: граматика, лексика, читання й аудіювання','До 60 хвилин · 20 завдань на рівень','Детальний розбір помилок чотирма мовами'],sections=[
('Навіщо цей тест?','Nederlandse Les допомагає не лише оцінити поточний рівень нідерландської, а й зрозуміти, чому виникають помилки та які теми варто повторити. Тест безкоштовний і не потребує реєстрації.'),
('Кому підходить тест','Тим, хто самостійно вивчає нідерландську. Тим, хто навчається з викладачем. Тим, хто готується до іспитів NT2 або inburgering. Тим, хто хоче визначити слабкі місця й обрати, що вчити далі.'),
('Як влаштована діагностика?','Тест починається з A1 і послідовно перевіряє рівні до B2. Кожен рівень має 20 завдань: 6 з граматики, 6 з лексики, 4 з читання та 4 з аудіювання. На активне проходження відведено до 60 хвилин, включно з повторною спробою. Аудіо можна слухати необмежено.'),
('Як визначається рівень?','75% і вище — перехід до наступного рівня; 50–74% — одна повторна спроба з іншим варіантом; нижче 50% — завершення. Якщо під час повторної спроби результат нижчий за 75%, тест завершується. Результат — найвищий повністю пройдений рівень; якщо тест не завершено, рівень може залишитися невизначеним.'),
('Завдання та варіанти','Банк містить 240 завдань: чотири рівні, по три варіанти з 20 завдань. Варіанти перевіряють ті самі теми зі зміненими формулюваннями, щоб повторна спроба не зводилася до впізнавання відповідей. Усі 240 завдань не пропонуються за одне проходження. Статистичну еквівалентність варіантів не перевіряли.'),
('Що показує звіт?','Персональний звіт показує результати за рівнями й компетенціями, які перевіряються. Для помилок наведено вашу і правильну відповіді, пояснення правила або стратегії та приклади. Ви отримуєте рекомендації щодо конкретних граматичних і лексичних тем та інших напрямів практики. Діаграми враховують останню спробу на кожному рівні. Якщо завдань мало, висновок лише попередній.'),
('Межі оцінювання','Це навчальна діагностика, а не офіційний іспит чи сертифікат NT2. Говоріння й письмо не оцінюються; для них потрібні окремі завдання.'),
('Прогрес і статистика','Прогрес зберігається у браузері на вашому пристрої. Реєстрація не потрібна. Надсилання ходу проходження та результатів для загальної статистики добровільне; ми не запитуємо ім’я чи контакти. Демозвіт містить вигадані відповіді й не надсилає статистику.'),
('Особистий словник і тренування','Із розбору помилок можна зберігати корисні слова й вирази та додавати власні. Словник і тренування безкоштовні й зберігаються лише у браузері на вашому пристрої; вони не надсилаються до статистики тесту. Під час нового тесту словник зберігається.'),
('Про Nederlandse Les','Підхід проєкту — пояснювати, чому відповідь правильна, пов’язувати помилки з конкретними темами й давати практичні орієнтири для подальшого навчання.')]),
'en':dict(locale='en_GB',name='English',title='Discover your Dutch level. Know what to study next.',audience_title='Who is the test for?',audience=['Learners studying Dutch independently.', 'Learners taking Dutch lessons with a teacher.', 'Anyone preparing for an NT2 or civic integration (inburgering) exam.', 'Anyone who wants to identify weak areas and decide what to study next.'],cta='Up to 60 minutes · Free · No account required',desc='Discover your Dutch level A1–B2 and what to study next. Free adaptive NT2 test with error analysis, language rules and recommendations. No account required.',about='About the test and methodology',demo='View a sample report',start='Open the test',loading='Loading the interactive test…',error='Could not load the test. Refresh the page.',js='JavaScript is required to take the test. The methodology page works without it.',language='Interface language',facts=['4 competencies: grammar, vocabulary, reading and listening','Up to 60 minutes · 20 questions per level','Detailed error analysis in four languages'],sections=[
('Why this test?','Nederlandse Les helps you not only estimate your current Dutch level but also understand why you make mistakes and which topics to practise next. The test is free and does not require an account.'),
('Who is the test for?','Learners studying Dutch independently. Learners taking Dutch lessons with a teacher. Anyone preparing for an NT2 or civic integration (inburgering) exam. Anyone who wants to identify weak areas and decide what to study next.'),
('How is the test structured?','The test starts at A1 and proceeds through B2. Each level has 20 items: 6 grammar, 6 vocabulary, 4 reading and 4 listening. You have up to 60 minutes of active test time, including any retry. Audio can be replayed as often as you like.'),
('How is the level estimated?','75% or higher: move to the next level; 50–74%: one retry with a different version; below 50%: finish. A retry score below 75% ends the test. The result is the highest fully passed level; an incomplete test may yield an undetermined level.'),
('Questions and versions','The question bank contains 240 items: four levels, with three versions of 20 items per level. The versions assess the same topics with changed wording, so a second attempt is not simply about recognising answers. You do not complete all 240 questions in one test. The versions have not been statistically validated for equivalence.'),
('What does the report show?','Your personal report shows results by level and assessed competency. For mistakes, you see your answer, the correct answer, an explanation of the rule or learning strategy, and examples. Recommendations cover specific grammar and vocabulary topics and other areas to practise. Charts use the latest attempt per level. Conclusions from small question samples are tentative.'),
('Assessment limitations','This is a diagnostic learning tool, not an official NT2 exam or certificate. Speaking and writing are not assessed; they require separate tasks.'),
('Progress and statistics','Progress is stored in the browser on your device. No account is required. Sharing test progress and results for general statistics is optional; we do not ask for your name or contact details. Sample reports use fictional answers and do not send statistics.'),
('Personal vocabulary and practice','Save useful words and expressions from your error review or add your own. The vocabulary and practice tools are free and stay local to your browser; they are not sent with test statistics. Your vocabulary is kept when you start a new test.'),
('About Nederlandse Les','Our approach is to explain why an answer is correct, connect mistakes to specific topics and offer practical guidance for further learning.')])
}
# Separate concise, localized social copy.
SOCIAL={
'ru':('Тест на уровень нидерландского A1–B2','Бесплатный адаптивный NT2-тест без регистрации. Узнайте свой уровень, получите объяснения ошибок и рекомендации, что учить дальше.','Зелёная обложка Nederlandse Les: тест по нидерландскому A1–B2, уровень и разбор ошибок, бесплатно и без регистрации.'),
'nl':('Niveautest Nederlands A1–B2','Gratis adaptieve NT2-test zonder account. Ontdek je niveau, krijg uitleg bij je fouten en zie wat je verder kunt oefenen.','Groene omslag van Nederlandse Les: niveautest Nederlands A1–B2, niveau en foutenanalyse, gratis en zonder account.'),
'uk':('Тест на рівень нідерландської A1–B2','Безкоштовний адаптивний NT2-тест без реєстрації. Дізнайтеся свій рівень, отримайте пояснення помилок і рекомендації, що вчити далі.','Зелена обкладинка Nederlandse Les: тест з нідерландської A1–B2, рівень і розбір помилок, безкоштовно й без реєстрації.'),
'en':('Dutch level test A1–B2','Free adaptive NT2 test without an account. Discover your level, understand your mistakes and get recommendations on what to study next.','Green Nederlandse Les cover: Dutch level test A1–B2, level and detailed feedback, free and without an account.')
}
# Public, static landing pages. Their content is accessible without running the app.
LEARN={
'ru':{
 'dictionary':dict(nav='Словарь нидерландского',title='Нидерландско-русский словарь онлайн с примерами',desc='Бесплатный личный словарь нидерландского языка: поиск слов, перевод на русский, примеры предложений, сохранение и тренировка лексики без регистрации.',action='Открыть мой словарь',intro='Изучаете нидерландский (голландский) язык? Найдите слово в готовой базе или добавьте своё выражение с переводом и примером. Соберите личный словарь и возвращайтесь к нему для повторения.',sections=[
 ('Как пользоваться словарём','Начните вводить слово по-нидерландски: появятся подсказки из общей базы. Выберите значение и подходящий пример, затем сохраните карточку. Если нужного слова нет, добавьте его вручную.'),
 ('Примеры слов и выражений','Артикль, перевод и живой пример помогают запоминать не только значение, но и употребление слова.'),
 ('Запоминайте слова из своих ошибок','После NT2-теста A1–B2 можно добавить полезные выражения прямо из разбора ошибок. У каждой карточки есть тема и статус: новое, учу или знаю.'),
 ('Ваш личный список','Слова хранятся в этом браузере без аккаунта. Их можно редактировать, удалять, группировать по темам и выгружать в CSV. Для повторения доступны три режима тренировки.')],
 meanings=['семья, родня','расписание','советоваться, обсуждать']),
 'practice':dict(nav='Тренировка нидерландских слов',title='Тренировка нидерландских слов онлайн — карточки и упражнения',desc='Учите нидерландские слова бесплатно: карточки с переводом, выбор из вариантов и ввод ответа. Повторяйте свою лексику по темам в обе стороны.',action='Начать тренировку слов',intro='Пополняйте словарный запас на нидерландском в удобном темпе: сохраняйте слова, вспоминайте их значения, проверяйте себя и повторяйте сложные выражения.',sections=[
 ('Карточки','Вспомните перевод, откройте ответ с примером и отметьте «Знаю» или «Ещё учу». Можно начать с перевода и вспоминать нидерландское слово.'),
 ('Выбор из вариантов','Выберите подходящий перевод или слово. После ответа вы увидите правильный вариант и пример. Если в вашем словаре мало слов, варианты берутся из общей базы.'),
 ('Ввод ответа','Напишите слово или перевод самостоятельно, затем сравните с образцом. Другие правильные формулировки тоже возможны. Если не помните ответ, нажмите «Не знаю».'),
 ('Повторение по темам и статусам','Сначала тренируются новые и сложные слова, знакомые встречаются реже. Выберите одну тему или весь словарь. В конце раунда вы увидите итог.')],
 exampleQ='Как сказать «Я ищу своё расписание» по-нидерландски?',exampleA='Ik zoek mijn rooster.',exampleHelp='het rooster — расписание. Mijn rooster — моё расписание.')
},
'nl':{
 'dictionary':dict(nav='Nederlandse woordenlijst',title='Nederlandse woordenlijst online met vertalingen en voorbeelden',desc='Gratis persoonlijke Nederlandse woordenlijst met zoeksuggesties, vertalingen, voorbeeldzinnen en woordenschatoefeningen, zonder account.',action='Open mijn woordenlijst',intro='Leer je Nederlands als tweede taal? Zoek een woord in de beschikbare woordenschat of voeg je eigen uitdrukking met betekenis en voorbeeld toe. Maak een persoonlijke woordenlijst om later te herhalen.',sections=[
 ('Zo gebruik je de woordenlijst','Begin een Nederlands woord te typen. Je krijgt suggesties uit de woordenbank. Kies een betekenis en een voorbeeldzin en bewaar de kaart. Voeg ontbrekende woorden zelf toe.'),
 ('Voorbeelden van woorden en uitdrukkingen','Leer een woord met het lidwoord, de betekenis en een voorbeeldzin, zodat je het ook in een zin kunt gebruiken.'),
 ('Leer van je eigen fouten','Na de NT2-niveautest A1–B2 kun je nuttige uitdrukkingen uit de foutenanalyse opslaan. Elke kaart kan een onderwerp en leerstatus hebben: nieuw, aan het leren of bekend.'),
 ('Jouw persoonlijke lijst','Je woorden blijven in deze browser, zonder account. Bewerk of verwijder ze, groepeer ze op onderwerp, exporteer ze als CSV en oefen in drie vormen.')],
 meanings=['mensen die familie van elkaar zijn','overzicht van geplande tijden','samen bespreken wat te doen']),
 'practice':dict(nav='Nederlandse woorden oefenen',title='Nederlandse woorden oefenen — gratis flashcards en oefeningen',desc='Oefen je Nederlandse woordenschat gratis met flitskaarten, meerkeuzevragen en getypte antwoorden. Herhaal eigen woorden in beide richtingen en per onderwerp.',action='Begin met woorden oefenen',intro='Breid je Nederlandse woordenschat uit in je eigen tempo: bewaar woorden, haal hun betekenis op, controleer je antwoord en herhaal lastige uitdrukkingen.',sections=[
 ('Flitskaarten','Bedenk de betekenis, bekijk het antwoord met een voorbeeld en kies of je het woord kent of nog leert. Je kunt ook vanuit de betekenis het Nederlandse woord ophalen.'),
 ('Meerkeuze','Kies het passende woord of de passende betekenis. Je ziet meteen het juiste antwoord en een voorbeeld. Bij weinig eigen woorden komen afleiders uit de woordenbank.'),
 ('Antwoord typen','Schrijf zelf een woord of betekenis en vergelijk je antwoord met het voorbeeld. Andere correcte formuleringen zijn mogelijk. Kies “Ik weet het niet” als je het antwoord niet weet.'),
 ('Herhalen op onderwerp en leerstatus','Nieuwe en lastige woorden krijgen voorrang, bekende woorden verschijnen minder vaak. Oefen per onderwerp of met de hele lijst. Na afloop zie je je resultaat.')],
 exampleQ='Welk woord past: Ik zoek mijn ___ om te zien hoe laat ik begin?',exampleA='Ik zoek mijn rooster om te zien hoe laat ik begin.',exampleHelp='Het rooster is een overzicht van geplande tijden.')
},
'uk':{
 'dictionary':dict(nav='Нідерландський словник',title='Нідерландсько-український словник онлайн з прикладами',desc='Безкоштовний особистий словник нідерландської мови: пошук слів, переклад українською, приклади речень, збереження та тренування без реєстрації.',action='Відкрити мій словник',intro='Вивчаєте нідерландську (голландську) мову? Знайдіть слово в готовій базі або додайте власний вираз із перекладом і прикладом. Створіть особистий словник для повторення.',sections=[
 ('Як користуватися словником','Почніть вводити слово нідерландською: з’являться підказки з бази. Виберіть значення та приклад і збережіть картку. Якщо слова немає, додайте його вручну.'),
 ('Приклади слів і виразів','Артикль, переклад і живий приклад допомагають запам’ятати не лише значення слова, а й його вживання.'),
 ('Вчіться на власних помилках','Після тесту NT2 A1–B2 можна зберегти корисні вирази з аналізу помилок. Картка має тему та статус: нове, вчу або знаю.'),
 ('Ваш особистий список','Слова зберігаються в цьому браузері без облікового запису. Їх можна редагувати, видаляти, групувати за темами, експортувати у CSV та тренувати в трьох режимах.')],
 meanings=['родина, сім’я','розклад','радитися, обговорювати']),
 'practice':dict(nav='Тренування нідерландських слів',title='Тренування нідерландських слів онлайн — картки та вправи',desc='Вивчайте нідерландські слова безкоштовно: картки з перекладом, вибір варіантів і введення відповіді. Повторюйте власну лексику за темами в обох напрямках.',action='Почати тренування слів',intro='Поповнюйте словниковий запас нідерландської мови у зручному темпі: зберігайте слова, пригадуйте їх значення, перевіряйте себе та повторюйте складні вирази.',sections=[
 ('Картки','Пригадайте переклад, відкрийте відповідь із прикладом та оберіть «Знаю» або «Ще вчу». Можна починати з перекладу та пригадувати слово нідерландською.'),
 ('Вибір з варіантів','Виберіть відповідне слово або переклад. Ви одразу побачите правильну відповідь і приклад. Якщо власних слів мало, варіанти беруться з бази.'),
 ('Введення відповіді','Напишіть слово або переклад самостійно та порівняйте зі зразком. Можливі й інші правильні формулювання. Якщо не пам’ятаєте відповідь, натисніть «Не знаю».'),
 ('Повторення за темами й статусами','Нові й складні слова трапляються частіше, відомі — рідше. Тренуйте одну тему або весь словник. Наприкінці раунду побачите підсумок.')],
 exampleQ='Як сказати «Я шукаю свій розклад» нідерландською?',exampleA='Ik zoek mijn rooster.',exampleHelp='het rooster — розклад. Mijn rooster — мій розклад.')
},
'en':{
 'dictionary':dict(nav='Dutch vocabulary dictionary',title='Dutch–English vocabulary dictionary online with examples',desc='Free personal Dutch vocabulary dictionary with word suggestions, English translations, example sentences and vocabulary practice. No account needed.',action='Open my vocabulary',intro='Learning Dutch as a second language? Find a word in the available word bank or add your own expression with a meaning and example. Build your personal vocabulary list and revisit it for practice.',sections=[
 ('How to use the dictionary','Start typing a Dutch word to see suggestions from the word bank. Select a meaning and an example sentence, then save the card. Add a missing word manually.'),
 ('Examples of words and expressions','Learn the article, meaning and an authentic example sentence together so you can use the word in context.'),
 ('Learn from your mistakes','After the A1–B2 NT2 level test, save useful expressions directly from your error review. Each card can have a topic and a learning status: new, learning or known.'),
 ('Your personal list','Words stay in this browser without an account. Edit, delete, group by topic, export as CSV and practise using three modes.')],
 meanings=['family, relatives','schedule','consult, discuss']),
 'practice':dict(nav='Practise Dutch words',title='Practise Dutch vocabulary online — free flashcards and exercises',desc='Learn Dutch words for free with flashcards, multiple choice and typed answers. Review your own vocabulary by topic and in both directions.',action='Start vocabulary practice',intro='Build your Dutch vocabulary at your own pace: save words, recall their meanings, check your answers and review difficult expressions.',sections=[
 ('Flashcards','Recall the meaning, reveal the answer and example, and choose whether you know the word or are still learning it. You can also start from a meaning and recall the Dutch word.'),
 ('Multiple choice','Choose the matching word or meaning. You immediately see the correct answer and an example. When your own list is small, distractors come from the word bank.'),
 ('Type an answer','Write a word or meaning yourself and compare with the model answer. Other correct phrasings are possible. Choose “I don’t know” if you cannot recall the answer.'),
 ('Review by topic and progress','New and difficult words come first; familiar words appear less often. Practise a single topic or your entire list and see your round summary.')],
 exampleQ='How do you say “I’m looking for my schedule” in Dutch?',exampleA='Ik zoek mijn rooster.',exampleHelp='het rooster — schedule. Mijn rooster — my schedule.')
}}
# Test-oriented search titles remain accurate about the actual product.
SEARCH_TITLE={'ru':'Бесплатный тест на уровень нидерландского языка A1–B2','nl':'Gratis niveautest Nederlands A1–B2 (NT2)','uk':'Безкоштовний тест на рівень нідерландської мови A1–B2','en':'Free Dutch level test A1–B2 (NT2)'}
EXAMPLE_WORDS=[('de familie','Mijn familie woont in Nederland.'),('het rooster','Ik bekijk mijn rooster.'),('overleggen','We moeten eerst overleggen.')]
EXAMPLE_TITLE={'ru':'Пример задания','nl':'Voorbeeldoefening','uk':'Приклад вправи','en':'Example exercise'}
VIDEO_NAV={'ru':'Видеоуроки','nl':'Videolessen','uk':'Відеоуроки','en':'Video lessons'}
SHOW_LABEL={'ru':'Показать ответ','nl':'Toon het antwoord','uk':'Показати відповідь','en':'Show answer'}

def route(lang,about=False):
    return ('' if lang=='ru' else lang+'/')+('about/' if about is True else about+'/' if isinstance(about,str) else '')
def url(lang,about=False):return SITE+route(lang,about)
def link(lang,about=False):return route(lang,about) or './'
def head(lang,about):
    x=D[lang];learn=LEARN[lang].get(about) if isinstance(about,str) else None
    title=((learn['title'] if learn else x['about'] if about else SEARCH_TITLE[lang])+' | Nederlandse Les')
    desc=learn['desc'] if learn else x['sections'][0][1] if about else x['desc']
    base='../'*(route(lang,about).count('/')) or './'
    image=SITE+('assets/share-study.jpg' if learn else 'assets/share-v2-'+lang+'.jpg')
    share_title=title if about else SOCIAL[lang][0]+' | Nederlandse Les'
    share_desc=desc if about else SOCIAL[lang][1]
    image_alt=learn['nav']+' | Nederlandse Les' if learn else SOCIAL[lang][2]
    metas={'description':desc,'theme-color':'#153f33','twitter:card':'summary_large_image','twitter:title':share_title,'twitter:description':share_desc,'twitter:image':image,'twitter:image:alt':image_alt}
    verification=ROOT/'google-site-verification.txt'
    if lang=='ru' and not about and verification.is_file():
        token=verification.read_text(encoding='utf-8').strip()
        if token: metas['google-site-verification']=token
    og={'og:type':'website','og:site_name':'Nederlandse Les','og:title':share_title,'og:description':share_desc,'og:url':url(lang,about),'og:image':image,'og:image:secure_url':image,'og:image:type':'image/jpeg','og:image:width':'1200','og:image:height':'630','og:image:alt':image_alt,'og:locale':x['locale']}
    return '\n'.join(['<!doctype html>',f'<html lang="{lang}">','<head>','<meta charset="utf-8">','<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',f'<base id="site-base" href="{base}">',f'<title>{e(title)}</title>']+[f'<meta name="{k}" content="{e(v)}">' for k,v in metas.items()]+[f'<meta property="{k}" content="{e(v)}">' for k,v in og.items()]+[f'<meta property="og:locale:alternate" content="{d["locale"]}">' for l,d in D.items() if l!=lang]+[f'<link rel="image_src" href="{image}">',f'<link rel="canonical" href="{url(lang,about)}">']+[f'<link rel="alternate" hreflang="{l}" href="{url(l,about)}">' for l in D]+[f'<link rel="alternate" hreflang="x-default" href="{url("ru",about)}">','<link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png">','<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">','<link rel="stylesheet" href="styles.css?v=22">','<script defer src="analytics-config.js?v=5"></script>','<script defer src="traffic.js?v=1"></script>'])
def entry(lang,demo=False):
    return link(lang)+('?demo=1' if demo else '?lang=ru' if lang=='ru' else '')+('&lang=ru' if demo and lang=='ru' else '')
def header(lang,about):
    x=D[lang]
    brand=f'<a class="brand" href="{entry(lang) if about else link(lang)}" id="home-link"><span class="brand-mark" aria-hidden="true">NL<span>.</span></span><span>Nederlandse Les<small>NT2 Niveautest</small></span></a>'
    if about:
        controls='<nav class="static-languages" aria-label="'+e(x['language'])+'">'+''.join(f'<a href="{link(l,about)}" lang="{l}" hreflang="{l}" aria-label="{e(D[l]["name"])}"'+(' aria-current="page"' if l==lang else '')+'>'+l.upper()+'</a>' for l in ['nl','ru','uk','en'])+'</nav>'
    else:
        segments='<div id="desktop-languages" class="language-segments" role="group" aria-label="'+e(x['language'])+'">'+''.join(f'<button type="button" data-lang="{l}" aria-label="{e(D[l]["name"])}" lang="{l}" aria-pressed="{str(l==lang).lower()}">{l.upper()}</button>' for l in ['nl','ru','uk','en'])+'</div>'
        controls=f'<a class="header-about" id="about-link" href="{link(lang,True)}">{e(x["about"])}</a><span class="clock" id="clock" hidden></span>'+segments+f'<label class="sr-only" id="lang-label" for="lang">{e(x["language"])}</label><div class="language-switcher"><select id="lang" aria-label="{e(x["language"])}">'+''.join(f'<option value="{l}"'+(' selected' if l==lang else '')+'>'+e(D[l]['name'])+'</option>' for l in ['nl','ru','uk','en'])+'</select></div>'

    return '<header class="header"><div class="topbar">'+brand+'<div class="header-controls">'+controls+'</div></div></header>'
def app_link(lang,tool):
    return link(lang)+'?'+tool+'=1'+('&lang=ru' if lang=='ru' else '')
def footer(lang,about):
    x=D[lang];learn=LEARN[lang]
    if about:
        nav=f'<a href="{entry(lang)}">{e(x["start"])}</a><a href="{link(lang,True)}">{e(x["about"])}</a>'
    else:
        nav=f'<a id="footer-about" href="{link(lang,True)}">{e(x["about"])}</a>'
    nav+=f'<a id="footer-dictionary" href="{link(lang,"dictionary")}">{e(learn["dictionary"]["nav"])}</a><a id="footer-practice" href="{link(lang,"practice")}">{e(learn["practice"]["nav"])}</a>'
    nav+=f'<a id="footer-videos" href="{link(lang,"videos")}">{e(VIDEO_NAV[lang])}</a>'
    nav+=f'<a href="{link(lang,"grammar")}">{e({"ru":"Грамматика","nl":"Grammatica","uk":"Граматика","en":"Grammar"}[lang])}</a>'
    traffic_notice={'ru': 'Считаем просмотры и приблизительные входы без cookies и идентификаторов. Не сохраняем IP или полные адреса переходов в статистике; сервер может вести технические журналы. Учитываем сигналы DNT/GPC.', 'nl': 'We tellen paginaweergaven en geschatte bezoeken zonder cookies of bezoekers-ID. IP-adressen en volledige verwijzings-URL’s worden niet opgeslagen in deze statistiek; de server kan technische logs bijhouden. We respecteren DNT/GPC.', 'uk': 'Рахуємо перегляди й приблизні входи без cookies та ідентифікаторів. IP і повні адреси переходів не зберігаємо у статистиці; сервер може вести технічні журнали. Враховуємо DNT/GPC.', 'en': 'We count page views and approximate entrances without cookies or visitor IDs. IP addresses and full referrer URLs are not stored in these statistics; server infrastructure may retain technical logs. We honour DNT/GPC.'}
    return '<footer class="footer">Nederlandse Les <span>·</span><nav class="footer-nav">'+nav+'</nav><small class="traffic-notice">'+e(traffic_notice[lang])+'</small></footer>'
def learn_page(lang,kind):
    x=D[lang];item=LEARN[lang][kind];other='practice' if kind=='dictionary' else 'dictionary'
    s=head(lang,kind)+'\n</head><body class="about-page learn-page">'+header(lang,kind)
    s+=f'<main class="methodology"><div class="stack"><nav class="method-breadcrumb"><a href="{entry(lang)}">← {e(x["start"])}</a></nav><section class="method-intro"><h1>{e(item["title"])}</h1><p>{e(item["intro"])}</p><div class="actions"><a class="link-button primary" href="{e(app_link(lang,kind))}">{e(item["action"])}</a><a class="link-button" href="{link(lang,other)}">{e(LEARN[lang][other]["nav"])}</a></div></section><div class="method-grid">'
    for i,(title,copy) in enumerate(item['sections']):
        s+=f'<article class="panel method-card"><h2>{e(title)}</h2><p>{e(copy)}</p>'
        if kind=='dictionary' and i==1:
            s+='<div class="seo-examples">'+''.join(f'<div><strong lang="nl">{e(word)}</strong><p>{e(meaning)}</p><p class="vocab-example" lang="nl">{e(example)}</p></div>' for (word,example),meaning in zip(EXAMPLE_WORDS,item['meanings']))+'</div>'
        s+='</article>'
    s+='</div>'
    if kind=='practice':
        s+=f'<section class="panel stack"><h2>{e(EXAMPLE_TITLE[lang])}</h2><p>{e(item["exampleQ"])}</p><details class="seo-example-answer"><summary>{e(SHOW_LABEL[lang])}</summary><p lang="nl"><strong>{e(item["exampleA"])}</strong></p><p>{e(item["exampleHelp"])}</p></details></section>'
    s+=f'<section class="panel stack"><div class="actions"><a class="link-button primary" href="{e(app_link(lang,kind))}">{e(item["action"])}</a><a class="link-button" href="{entry(lang)}">{e(x["start"])}</a></div></section></div></main>'+footer(lang,kind)
    return s+'\n</body>\n</html>\n'
for lang,x in D.items():
    for about in (False,True):
        path=ROOT/route(lang,about)/'index.html';path.parent.mkdir(parents=True,exist_ok=True)
        s=head(lang,about)
        if about:
            s+='\n</head><body class="about-page">'+header(lang,True)
            s+=f'<main class="methodology"><div class="stack"><nav class="method-breadcrumb"><a href="{entry(lang)}">← {e(x["start"])}</a></nav><section class="method-intro"><p class="eyebrow">Nederlandse Les · NT2 A1–B2</p><h1>{e(x["about"])}</h1><p>{e(x["sections"][0][1])}</p><div class="actions"><a class="link-button primary" href="{entry(lang)}">{e(x["start"])}</a><a class="link-button" href="{entry(lang,True)}">{e(x["demo"])}</a></div></section><div class="method-grid">'
            for t,p in x['sections'][1:]:s+=f'<article class="panel method-card"><h2>{e(t)}</h2><p>{e(p)}</p></article>'
            s+='</div></div></main>'+footer(lang,True)
        else:
            s+='\n<link rel="stylesheet" href="study-links.css?v=5">'
            s+='\n<link rel="stylesheet" href="video-lessons.css?v=3">'
            s+='\n<link rel="stylesheet" href="winter.css?v=1">'
            for src in ['data.js','translations.js?v=14','explanations.js?v=6','variants.js?v=4','learning.js?v=1','choice-glossary.js?v=1','analytics-client.js?v=8','study-cards.js?v=2','study.js?v=12','demo.js?v=6','video-lessons.js?v=11','app.js?v=29']:s+=f'\n<script defer src="{src}"></script>'
            s+='\n</head><body'+f' data-route-lang="{lang}"'+'>'+header(lang,False)
            s+=f'<main id="app" tabindex="-1"><section class="panel stack static-entry"><p class="eyebrow">NT2 Niveautest · A1–B2</p><h1>{e(x["title"])}</h1><p>{e(x["desc"])}</p><ul class="rules">'+''.join('<li>'+e(y)+'</li>' for y in x['facts'])+f'</ul><p>{e(x["cta"])}</p><h2>{e(x["audience_title"])}</h2><ul class="rules">'+''.join('<li>'+e(y)+'</li>' for y in x['audience'])+f'</ul><p><a href="{link(lang,True)}">{e(x["about"])}</a></p><p id="loading" role="status">{e(x["loading"])}</p><noscript><p>{e(x["js"])}</p></noscript></section></main>'+footer(lang,False)
            s+='<div id="toast" role="status" aria-live="polite" hidden></div><script>window.addEventListener("load",function(){setTimeout(function(){var el=document.getElementById("loading");if(el)el.textContent='+json.dumps(x['error'],ensure_ascii=False)+'},1200)});</script>'
        path.write_text(s+'\n</body>\n</html>\n',encoding='utf-8')
for lang in D:
    for kind in ('dictionary','practice'):
        path=ROOT/route(lang,kind)/'index.html';path.parent.mkdir(parents=True,exist_ok=True)
        path.write_text(learn_page(lang,kind),encoding='utf-8')
(ROOT/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('  <url><loc>'+url(l,a)+'</loc></url>\n' for l in D for a in (False,True,'dictionary','practice'))+'</urlset>\n',encoding='utf-8')


from seo_pages import build
build(ROOT,SITE,D,route,link,head,header,footer)
