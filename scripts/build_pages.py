"""Generate crawlable, localized entry and methodology pages."""
from pathlib import Path
from html import escape as e
import json
ROOT=Path(__file__).resolve().parents[1]
SITE='https://valerianllll.github.io/nederlandse-les/'
D={
'ru':dict(locale='ru_RU',name='Русский',title='Узнайте свой уровень нидерландского',desc='Определите уровень нидерландского A1–B2 и получите подробный разбор ошибок, правила и персональные рекомендации. Бесплатный диагностический тест Nederlandse Les.',about='О тесте и методологии',demo='Посмотреть пример отчёта',start='Открыть тест',loading='Загружаем интерактивный тест…',error='Не удалось загрузить тест. Обновите страницу.',js='Для прохождения теста нужен JavaScript. Методология доступна без него.',language='Язык интерфейса',facts=['4 компетенции: грамматика, лексика, чтение и аудирование','До 60 минут · 20 заданий на уровень','Подробный разбор ошибок на четырёх языках'],sections=[
('Зачем нужен этот тест','Nederlandse Les — образовательный проект, который помогает изучающим нидерландский понять свои сильные стороны и определить, что повторить дальше. Важен не только уровень, но и понимание каждой ошибки.'),
('Как устроена диагностика','Тест начинается с A1 и последовательно проверяет уровни до B2. Каждый уровень включает 20 заданий: 6 по грамматике, 6 по лексике, 4 по чтению и 4 по аудированию. На активное прохождение отводится до 60 минут, включая повторную попытку. Аудио можно слушать неограниченно.'),
('Как определяется уровень','75% и выше — переход к следующему уровню; 50–74% — одна повторная попытка с другим вариантом; ниже 50% — завершение. Если при повторной попытке результат ниже 75%, тест заканчивается. Итоговый уровень — самый высокий полностью пройденный уровень, а при незавершённых заданиях оценка может быть неопределённой.'),
('Задания и варианты','Для каждого уровня предусмотрены три близких по содержанию варианта. Они проверяют те же темы с изменёнными формулировками. Варианты не проходили статистическую проверку на эквивалентность.'),
('Что показывает отчёт','Результаты по уровням и компетенциям, приоритетные темы, ваши и правильные ответы, объяснения, правила, примеры и рекомендации. Диаграммы используют последнюю попытку на каждом уровне. Если по теме мало заданий, вывод предварительный.'),
('Границы оценки','Это учебная диагностика, а не официальный экзамен или сертификат NT2. Говорение и письмо здесь не оцениваются; для полной оценки языка нужны отдельные задания.'),
('Прогресс и статистика','Прогресс хранится в браузере на вашем устройстве. Для теста регистрация не нужна. Отправка результатов для общей статистики добровольна: мы не запрашиваем имя или контакты. Демонстрационный отчёт содержит вымышленные ответы и не отправляет статистику.'),
('О Nederlandse Les','Подход проекта — объяснять, почему ответ правильный, связывать ошибки с конкретными темами и давать практические ориентиры для дальнейшего обучения.')]),
'nl':dict(locale='nl_NL',name='Nederlands',title='Ontdek je niveau Nederlands',desc='Ontdek je niveau Nederlands A1–B2 met uitgebreide foutenanalyse, taalregels en persoonlijke aanbevelingen. Gratis diagnostische test van Nederlandse Les.',about='Over de test en methode',demo='Bekijk een voorbeeldrapport',start='Open de test',loading='De interactieve test wordt geladen…',error='De test kon niet worden geladen. Vernieuw de pagina.',js='JavaScript is nodig om de test te maken. De uitleg over de methode is zonder JavaScript beschikbaar.',language='Interfacetaal',facts=['4 vaardigheden: grammatica, woordenschat, lezen en luisteren','Tot 60 minuten · 20 vragen per niveau','Uitgebreide foutenanalyse in vier talen'],sections=[
('Waarom deze test?','Nederlandse Les is een onderwijsproject dat leerders helpt hun sterke punten te ontdekken en te bepalen wat ze verder kunnen oefenen. Niet alleen het niveau telt, maar ook het begrijpen van iedere fout.'),
('Hoe werkt de test?','Je begint bij A1 en doorloopt de niveaus tot B2. Elk niveau heeft 20 vragen: 6 grammatica, 6 woordenschat, 4 lezen en 4 luisteren. Je hebt maximaal 60 minuten actieve testtijd, inclusief een eventuele herkansing. Je mag de audio zo vaak beluisteren als je wilt.'),
('Hoe wordt het niveau bepaald?','75% of hoger: door naar het volgende niveau; 50–74%: één herkansing met een andere variant; lager dan 50%: einde van de test. Bij een herkansing onder 75% stopt de test. Het hoogste volledig behaalde niveau is het resultaat. Bij een onvolledige test kan het niveau onbepaald zijn.'),
('Vragen en varianten','Elk niveau heeft drie inhoudelijk vergelijkbare varianten. Ze toetsen dezelfde onderwerpen met aangepaste formuleringen. De statistische gelijkwaardigheid is niet onderzocht.'),
('Wat staat in het rapport?','Scores per niveau en vaardigheid, prioritaire oefenthema’s, jouw en de juiste antwoorden, uitleg, regels, voorbeelden en aanbevelingen. De grafieken gebruiken de laatste poging per niveau. Bij weinig vragen is een conclusie slechts een aanwijzing.'),
('Grenzen van de beoordeling','Dit is een diagnostisch leermiddel, geen officieel NT2-examen of certificaat. Spreken en schrijven worden niet beoordeeld; daarvoor zijn aparte opdrachten nodig.'),
('Voortgang en statistiek','Je voortgang wordt in de browser op je apparaat bewaard. Een account is niet nodig. Het delen van resultaten voor algemene statistiek is vrijwillig; we vragen geen naam of contactgegevens. Het voorbeeldrapport gebruikt fictieve antwoorden en stuurt geen statistieken.'),
('Over Nederlandse Les','Het project maakt duidelijk waarom een antwoord juist is, koppelt fouten aan concrete onderwerpen en geeft praktische aanwijzingen om verder te leren.')]),
'uk':dict(locale='uk_UA',name='Українська',title='Дізнайтеся свій рівень нідерландської',desc='Визначте рівень нідерландської A1–B2 й отримайте детальний розбір помилок, правила та персональні рекомендації. Безкоштовний діагностичний тест Nederlandse Les.',about='Про тест і методологію',demo='Переглянути приклад звіту',start='Відкрити тест',loading='Завантажуємо інтерактивний тест…',error='Не вдалося завантажити тест. Оновіть сторінку.',js='Для проходження тесту потрібен JavaScript. Методологія доступна без нього.',language='Мова інтерфейсу',facts=['4 компетенції: граматика, лексика, читання й аудіювання','До 60 хвилин · 20 завдань на рівень','Детальний розбір помилок чотирма мовами'],sections=[
('Навіщо цей тест?','Nederlandse Les — освітній проєкт, що допомагає тим, хто вивчає нідерландську, зрозуміти свої сильні сторони й визначити, що повторювати далі. Важливий не лише рівень, а й розуміння кожної помилки.'),
('Як влаштована діагностика?','Тест починається з A1 і послідовно перевіряє рівні до B2. Кожен рівень має 20 завдань: 6 з граматики, 6 з лексики, 4 з читання та 4 з аудіювання. На активне проходження відведено до 60 хвилин, включно з повторною спробою. Аудіо можна слухати необмежено.'),
('Як визначається рівень?','75% і вище — перехід до наступного рівня; 50–74% — одна повторна спроба з іншим варіантом; нижче 50% — завершення. Якщо під час повторної спроби результат нижчий за 75%, тест завершується. Результат — найвищий повністю пройдений рівень; якщо тест не завершено, рівень може залишитися невизначеним.'),
('Завдання та варіанти','Для кожного рівня є три близькі за змістом варіанти. Вони перевіряють ті самі теми зі зміненими формулюваннями. Статистичну еквівалентність варіантів не перевіряли.'),
('Що показує звіт?','Результати за рівнями й компетенціями, пріоритетні теми, ваші та правильні відповіді, пояснення, правила, приклади й рекомендації. Діаграми враховують останню спробу на кожному рівні. Якщо завдань мало, висновок лише попередній.'),
('Межі оцінювання','Це навчальна діагностика, а не офіційний іспит чи сертифікат NT2. Говоріння й письмо не оцінюються; для них потрібні окремі завдання.'),
('Прогрес і статистика','Прогрес зберігається у браузері на вашому пристрої. Реєстрація не потрібна. Надсилання результатів для загальної статистики добровільне; ми не запитуємо ім’я чи контакти. Демозвіт містить вигадані відповіді й не надсилає статистику.'),
('Про Nederlandse Les','Підхід проєкту — пояснювати, чому відповідь правильна, пов’язувати помилки з конкретними темами й давати практичні орієнтири для подальшого навчання.')]),
'en':dict(locale='en_GB',name='English',title='Discover your Dutch level',desc='Find your Dutch level A1–B2 with detailed error analysis, language rules and personalised recommendations. Free diagnostic test by Nederlandse Les.',about='About the test and methodology',demo='View a sample report',start='Open the test',loading='Loading the interactive test…',error='Could not load the test. Refresh the page.',js='JavaScript is required to take the test. The methodology page works without it.',language='Interface language',facts=['4 competencies: grammar, vocabulary, reading and listening','Up to 60 minutes · 20 questions per level','Detailed error analysis in four languages'],sections=[
('Why this test?','Nederlandse Les is an educational project that helps Dutch learners understand their strengths and decide what to practise next. Understanding each mistake matters as much as the level itself.'),
('How is the test structured?','The test starts at A1 and proceeds through B2. Each level has 20 items: 6 grammar, 6 vocabulary, 4 reading and 4 listening. You have up to 60 minutes of active test time, including any retry. Audio can be replayed as often as you like.'),
('How is the level estimated?','75% or higher: move to the next level; 50–74%: one retry with a different version; below 50%: finish. A retry score below 75% ends the test. The result is the highest fully passed level; an incomplete test may yield an undetermined level.'),
('Questions and versions','Each level has three closely related versions that assess the same topics using changed wording. The versions have not been statistically validated for equivalence.'),
('What does the report show?','Scores by level and competency, priority topics, your answers and correct answers, explanations, rules, examples and recommendations. Charts use the latest attempt per level. Conclusions from small question samples are tentative.'),
('Assessment limitations','This is a diagnostic learning tool, not an official NT2 exam or certificate. Speaking and writing are not assessed; they require separate tasks.'),
('Progress and statistics','Progress is stored in the browser on your device. No account is required. Sharing results for general statistics is optional; we do not ask for your name or contact details. Sample reports use fictional answers and do not send statistics.'),
('About Nederlandse Les','Our approach is to explain why an answer is correct, connect mistakes to specific topics and offer practical guidance for further learning.')])
}
# Separate concise, localized social copy. Search metadata stays unchanged.
SOCIAL={
'ru':('Тест на уровень нидерландского A1–B2','Бесплатный тест без регистрации: грамматика, лексика, чтение и аудирование. В конце — подробный разбор ошибок.','Зелёная обложка Nederlandse Les: тест по нидерландскому A1–B2, уровень и разбор ошибок, бесплатно и без регистрации.'),
'nl':('Niveautest Nederlands A1–B2','Gratis test zonder account: grammatica, woordenschat, lezen en luisteren. Na afloop krijg je een uitgebreide foutenanalyse.','Groene omslag van Nederlandse Les: niveautest Nederlands A1–B2, niveau en foutenanalyse, gratis en zonder account.'),
'uk':('Тест на рівень нідерландської A1–B2','Безкоштовний тест без реєстрації: граматика, лексика, читання й аудіювання. Наприкінці — детальний розбір помилок.','Зелена обкладинка Nederlandse Les: тест з нідерландської A1–B2, рівень і розбір помилок, безкоштовно й без реєстрації.'),
'en':('Dutch level test A1–B2','Free test without an account: grammar, vocabulary, reading and listening. Get a detailed error analysis at the end.','Green Nederlandse Les cover: Dutch level test A1–B2, level and detailed feedback, free and without an account.')
}
def route(lang,about=False):
    return ('' if lang=='ru' else lang+'/')+('about/' if about else '')
def url(lang,about=False):return SITE+route(lang,about)
def link(lang,about=False):return route(lang,about) or './'
def head(lang,about):
    x=D[lang];title=(x['about'] if about else x['title']+' · A1–B2')+' | Nederlandse Les';desc=x['sections'][0][1] if about else x['desc']
    base='../'*((lang!='ru')+about) or './'
    image=SITE+'assets/share-v2-'+lang+'.jpg'
    share_title=title if about else SOCIAL[lang][0]+' | Nederlandse Les'
    share_desc=desc if about else SOCIAL[lang][1]
    image_alt=SOCIAL[lang][2]
    metas={'description':desc,'theme-color':'#153f33','twitter:card':'summary_large_image','twitter:title':share_title,'twitter:description':share_desc,'twitter:image':image,'twitter:image:alt':image_alt}
    og={'og:type':'website','og:site_name':'Nederlandse Les','og:title':share_title,'og:description':share_desc,'og:url':url(lang,about),'og:image':image,'og:image:secure_url':image,'og:image:type':'image/jpeg','og:image:width':'1200','og:image:height':'630','og:image:alt':image_alt,'og:locale':x['locale']}
    return '\n'.join(['<!doctype html>',f'<html lang="{lang}">','<head>','<meta charset="utf-8">','<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',f'<base id="site-base" href="{base}">',f'<title>{e(title)}</title>']+[f'<meta name="{k}" content="{e(v)}">' for k,v in metas.items()]+[f'<meta property="{k}" content="{e(v)}">' for k,v in og.items()]+[f'<meta property="og:locale:alternate" content="{d["locale"]}">' for l,d in D.items() if l!=lang]+[f'<link rel="image_src" href="{image}">',f'<link rel="canonical" href="{url(lang,about)}">']+[f'<link rel="alternate" hreflang="{l}" href="{url(l,about)}">' for l in D]+[f'<link rel="alternate" hreflang="x-default" href="{url("ru",about)}">','<link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png">','<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">','<link rel="stylesheet" href="styles.css?v=12">'])
def entry(lang,demo=False):
    return link(lang)+('?demo=1' if demo else '?lang=ru' if lang=='ru' else '')+('&lang=ru' if demo and lang=='ru' else '')
def header(lang,about):
    x=D[lang]
    brand=f'<a class="brand" href="{entry(lang) if about else link(lang)}" id="home-link"><span class="brand-mark" aria-hidden="true">NL<span>.</span></span><span>Nederlandse Les<small>NT2 Niveautest</small></span></a>'
    if about:
        controls='<nav class="static-languages" aria-label="'+e(x['language'])+'">'+''.join(f'<a href="{link(l,True)}" lang="{l}" hreflang="{l}" aria-label="{e(D[l]["name"])}"'+(' aria-current="page"' if l==lang else '')+'>'+l.upper()+'</a>' for l in ['nl','ru','uk','en'])+'</nav>'
    else:
        segments='<div id="desktop-languages" class="language-segments" role="group" aria-label="'+e(x['language'])+'">'+''.join(f'<button type="button" data-lang="{l}" aria-label="{e(D[l]["name"])}" lang="{l}" aria-pressed="{str(l==lang).lower()}">{l.upper()}</button>' for l in ['nl','ru','uk','en'])+'</div>'
        controls=f'<a class="header-about" id="about-link" href="{link(lang,True)}">{e(x["about"])}</a><span class="clock" id="clock" hidden></span>'+segments+f'<label class="sr-only" id="lang-label" for="lang">{e(x["language"])}</label><div class="language-switcher"><select id="lang" aria-label="{e(x["language"])}">'+''.join(f'<option value="{l}"'+(' selected' if l==lang else '')+'>'+e(D[l]['name'])+'</option>' for l in ['nl','ru','uk','en'])+'</select></div>'

    return '<header class="header"><div class="topbar">'+brand+'<div class="header-controls">'+controls+'</div></div></header>'
def footer(lang,about):
    x=D[lang];return f'<footer class="footer">Nederlandse Les <span>·</span> <a id="footer-about" href="{entry(lang) if about else link(lang,True)}">{e(x["start"] if about else x["about"])}</a></footer>'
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
            for src in ['data.js','translations.js?v=10','explanations.js?v=6','variants.js?v=4','learning.js?v=1','analytics-config.js?v=5','analytics-client.js?v=6','demo.js?v=4','app.js?v=12']:s+=f'\n<script defer src="{src}"></script>'
            s+='\n</head><body'+(f' data-route-lang="{lang}"' if lang!='ru' else '')+'>'+header(lang,False)
            s+=f'<main id="app" tabindex="-1"><section class="panel stack static-entry"><p class="eyebrow">NT2 Niveautest · A1–B2</p><h1>{e(x["title"])}</h1><p>{e(x["desc"])}</p><ul class="rules">'+''.join('<li>'+e(y)+'</li>' for y in x['facts'])+f'</ul><p><a href="{link(lang,True)}">{e(x["about"])}</a></p><p id="loading" role="status">{e(x["loading"])}</p><noscript><p>{e(x["js"])}</p></noscript></section></main>'+footer(lang,False)
            s+='<div id="toast" role="status" aria-live="polite" hidden></div><script>window.addEventListener("load",function(){setTimeout(function(){var el=document.getElementById("loading");if(el)el.textContent='+json.dumps(x['error'],ensure_ascii=False)+'},1200)});</script>'
        path.write_text(s+'\n</body>\n</html>\n',encoding='utf-8')
(ROOT/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('  <url><loc>'+url(l,a)+'</loc></url>\n' for l in D for a in (False,True))+'</urlset>\n',encoding='utf-8')
