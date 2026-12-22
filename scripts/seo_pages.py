"""Generate localized, crawlable entry pages using the existing test and video bank."""
import json,re,subprocess
from html import escape as e
from pathlib import Path

LANGS=('ru','nl','uk','en')
LEVELS=('A1','A2','B1','B2')
# UI copy intentionally concise; the app supplies the actual test/lesson.
COPY={
'ru':{'test':'Тест по нидерландскому языку','desc':'Бесплатный тест выбранного уровня: 20 заданий по грамматике, лексике, чтению и аудированию. С подробным разбором ошибок, без регистрации.','scope':'Проверяется только выбранный уровень. Порог — 15 из 20 верных ответов. Тест не является официальным сертификатом.','choose':'Проверить конкретный уровень','full':'Полный адаптивный тест A1–B2','video':'Видеоуроки нидерландского языка','vdesc':'Аудирование нидерландского языка с лексикой, упражнениями и обсуждением.','grammar':'Грамматика нидерландского с упражнениями','gdesc':'Правила с примерами и заданиями для самостоятельной практики.','words':'Лексика нидерландского языка','examples':'Примеры','practice':'Проверьте себя','answer':'Показать ответ','vocab':'Слова и выражения','warm':'Вопросы перед просмотром','source':'Источник видео','levels':['Повседневные фразы, простые вопросы и базовые глаголы.','Бытовые ситуации, прошедшее время и короткие тексты.','Связная речь, конструкции и разговоры на знакомые темы.','Более сложные конструкции, нюансы словоупотребления и длинные тексты.']},
'nl':{'test':'Niveautest Nederlands','desc':'Gratis test van één niveau: 20 vragen over grammatica, woordenschat, lezen en luisteren. Met foutenanalyse, zonder account.','scope':'Alleen het gekozen niveau wordt getoetst. De oefengrens is 15 van 20 juiste antwoorden. Geen officieel certificaat.','choose':'Test één niveau','full':'Volledige adaptieve niveautest A1–B2','video':'Videolessen Nederlands','vdesc':'Oefen luisteren met woordenschat, opdrachten en gespreksvragen.','grammar':'Nederlandse grammatica oefenen','gdesc':'Taalregels, voorbeelden en oefeningen voor zelfstudie.','words':'Nederlandse woordenschat','examples':'Voorbeelden','practice':'Test jezelf','answer':'Toon antwoord','vocab':'Woorden en uitdrukkingen','warm':'Vragen vooraf','source':'Bron van de video','levels':['Dagelijkse zinnen, eenvoudige vragen en basiswerkwoorden.','Dagelijkse situaties, verleden tijd en korte teksten.','Samenhangende taal, grammatica en gesprekken over bekende onderwerpen.','Complexere constructies, nuances en langere teksten.']},
'uk':{'test':'Тест з нідерландської мови','desc':'Безкоштовний тест обраного рівня: 20 завдань з граматики, лексики, читання й аудіювання. З розбором помилок, без реєстрації.','scope':'Перевіряється лише обраний рівень. Поріг — 15 із 20 правильних відповідей. Тест не є офіційним сертифікатом.','choose':'Перевірити конкретний рівень','full':'Повний адаптивний тест A1–B2','video':'Відеоуроки нідерландської мови','vdesc':'Аудіювання з лексикою, завданнями та обговоренням.','grammar':'Граматика нідерландської з вправами','gdesc':'Правила, приклади та вправи для самостійної практики.','words':'Лексика нідерландської мови','examples':'Приклади','practice':'Перевірте себе','answer':'Показати відповідь','vocab':'Слова та вирази','warm':'Запитання перед переглядом','source':'Джерело відео','levels':['Повсякденні фрази, прості запитання та базові дієслова.','Побутові ситуації, минулий час і короткі тексти.','Зв’язне мовлення, конструкції та розмови на знайомі теми.','Складніші конструкції, нюанси слововживання та довгі тексти.']},
'en':{'test':'Dutch level test','desc':'Free test of one selected level: 20 grammar, vocabulary, reading and listening questions. Detailed feedback, no registration.','scope':'Only the selected level is tested. The practice threshold is 15 out of 20 correct. Not an official certificate.','choose':'Test a specific level','full':'Full adaptive A1–B2 placement test','video':'Dutch video lessons','vdesc':'Practise Dutch listening with vocabulary, activities and discussion questions.','grammar':'Dutch grammar exercises','gdesc':'Rules, examples and exercises for independent practice.','words':'Dutch vocabulary','examples':'Examples','practice':'Test yourself','answer':'Show answer','vocab':'Words and expressions','warm':'Before watching','source':'Video source','levels':['Everyday phrases, simple questions and basic verbs.','Everyday situations, past tenses and short texts.','Connected language, grammar and conversations on familiar topics.','More complex structures, vocabulary nuances and longer texts.']}
}
# Each explanation is authored for learners, not generated from keyword stuffing.
GRAMMAR=[
('de-het','A1–A2',['De или het: артикли','De of het: lidwoorden','De чи het: артиклі','De or het: articles'],[
'У существительных есть артикль de или het. Запоминайте слово вместе с артиклем. Во множественном числе используется de, а у уменьшительных существительных в единственном числе — het. Например: de tafel, het boek, de boeken, het tafeltje.',
'Zelfstandige naamwoorden hebben de of het. Leer het lidwoord bij het woord. In het meervoud gebruik je de, bij verkleinwoorden in het enkelvoud het. Bijvoorbeeld: de tafel, het boek, de boeken, het tafeltje.',
'Іменники мають артикль de або het. Запам’ятовуйте слово разом з артиклем. У множині вживається de, а зі зменшувальними іменниками в однині — het. Наприклад: de tafel, het boek, de boeken, het tafeltje.',
'Dutch nouns take de or het. Learn the article together with the noun. Plurals use de; singular diminutives use het. For example: de tafel, het boek, de boeken, het tafeltje.'],['De tafel staat in de keuken.','Het boek ligt op tafel.','De boeken zijn nieuw.','Het huisje is klein.'],[('___ huis','het huis'),('___ stoel','de stoel'),('___ kinderen','de kinderen'),('___ kindje','het kindje'),('___ afspraak','de afspraak'),('___ raam','het raam')]),
('perfectum','A2',['Perfectum: прошедшее время','Perfectum: voltooide tijd','Perfectum: минулий час','Perfectum: present perfect'],[
'Perfectum образуется с hebben или zijn и причастием. У большинства глаголов используется hebben. Ряд глаголов движения и изменения состояния при указании направления или результата требует zijn: Ik ben naar huis gegaan. Причастие часто стоит в конце предложения. У правильных глаголов проверяйте окончание -d/-t, а неправильные формы учите отдельно.',
'Het perfectum bestaat uit hebben of zijn en een voltooid deelwoord. De meeste werkwoorden gebruiken hebben. Een aantal werkwoorden van beweging of verandering gebruikt zijn bij richting of resultaat: Ik ben naar huis gegaan. Het voltooid deelwoord staat vaak achteraan. Controleer bij regelmatige werkwoorden -d/-t; leer onregelmatige vormen apart.',
'Perfectum утворюється з hebben або zijn і дієприкметника. Більшість дієслів уживаються з hebben. Деякі дієслова руху або зміни стану з напрямком чи результатом потребують zijn: Ik ben naar huis gegaan. Дієприкметник часто стоїть наприкінці речення. У правильних дієслів перевіряйте -d/-t, неправильні форми вивчайте окремо.',
'The perfectum uses hebben or zijn plus a past participle. Most verbs take hebben. Certain motion and change-of-state verbs take zijn with a direction or result: Ik ben naar huis gegaan. The participle often goes at the end. Check regular -d/-t endings; learn irregular participles separately.'],['Ik heb gisteren gewerkt.','Zij is naar de winkel gegaan.','We hebben samen gegeten.','Hij heeft de deur geopend.'],[('Ik ___ gisteren gewerkt.','heb'),('Zij ___ naar huis gegaan.','is'),('Wij hebben koffie ___ (drinken).','gedronken'),('Hij heeft een brief ___ (schrijven).','geschreven'),('Jullie ___ veel geleerd.','hebben'),('Ik ben om acht uur ___ (opstaan).','opgestaan')]),
('onregelmatige-werkwoorden','A2–B1',['Неправильные глаголы','Onregelmatige werkwoorden','Неправильні дієслова','Irregular Dutch verbs'],[
'У неправильных глаголов меняется основа в прошедшем времени и/или причастии. Учите три формы вместе: gaan – ging – gegaan; zien – zag – gezien; schrijven – schreef – geschreven. В предложении с hebben или zijn используйте причастие, а в простом прошедшем — форму verleden tijd.',
'Bij onregelmatige werkwoorden verandert de stam in de verleden tijd en/of het voltooid deelwoord. Leer drie vormen samen: gaan – ging – gegaan; zien – zag – gezien; schrijven – schreef – geschreven. Gebruik na hebben of zijn het voltooid deelwoord en in de onvoltooid verleden tijd de verleden vorm.',
'У неправильних дієслів змінюється основа в минулому часі та/або дієприкметнику. Вивчайте три форми разом: gaan – ging – gegaan; zien – zag – gezien; schrijven – schreef – geschreven. З hebben або zijn використовуйте дієприкметник, а в простому минулому — форму verleden tijd.',
'Irregular verbs change their stem in the past tense and/or participle. Learn three forms together: gaan – ging – gegaan; zien – zag – gezien; schrijven – schreef – geschreven. After hebben or zijn use the participle; in the simple past use the past-tense form.'],['Ik ging gisteren naar school.','Ik ben naar school gegaan.','Zij schreef een e-mail.','Zij heeft een e-mail geschreven.'],[('zien: zag – ___','gezien'),('nemen: nam – ___','genomen'),('vinden: vond – ___','gevonden'),('Ik ___ gisteren een vriend. (zien, verleden tijd)','zag'),('Hij heeft een boek ___ (lezen).','gelezen'),('Zij ___ naar huis. (gaan, verleden tijd)','ging')]),
('scheidbare-werkwoorden','A2',['Разделяемые глаголы','Scheidbare werkwoorden','Відокремлювані дієслова','Dutch separable verbs'],[
'В главном предложении разделяемая приставка часто стоит в конце: Ik sta vroeg op. В придаточном глагол обычно пишется слитно: omdat ik vroeg opsta. В perfectum ge- вставляется между приставкой и основой: opgestaan. После модального глагола инфинитив остаётся слитным: Ik moet opstaan.',
'In een hoofdzin staat het scheidbare deel vaak achteraan: Ik sta vroeg op. In een bijzin schrijf je het werkwoord meestal aaneen: omdat ik vroeg opsta. In het perfectum staat ge- tussen het voorvoegsel en de stam: opgestaan. Na een modaal werkwoord blijft de infinitief heel: Ik moet opstaan.',
'У головному реченні відокремлювана частина часто стоїть наприкінці: Ik sta vroeg op. У підрядному дієслово зазвичай пишеться разом: omdat ik vroeg opsta. У perfectum ge- вставляється між префіксом та основою: opgestaan. Після модального дієслова інфінітив залишається цілим: Ik moet opstaan.',
'In a main clause the separable prefix often moves to the end: Ik sta vroeg op. In a subordinate clause the verb is usually joined: omdat ik vroeg opsta. In the perfectum ge- goes between the prefix and stem: opgestaan. After a modal verb the infinitive remains joined: Ik moet opstaan.'],['Ik bel mijn moeder op.','Omdat ik mijn moeder opbel.','Ik heb mijn moeder opgebeld.','Ik wil mijn moeder opbellen.'],[('Ik ___ mijn jas aan. (aantrekken)','trek'),('Hij maakt de kamer ___. (schoonmaken)','schoon'),('Ik moet morgen vroeg ___. (opstaan)','opstaan'),('Wij hebben de keuken ___. (opruimen)','opgeruimd'),('Omdat zij haar jas ___. (aantrekken)','aantrekt'),('De trein komt om negen uur ___. (aankomen)','aan')]),
('woordvolgorde','A1–B1',['Порядок слов','Woordvolgorde','Порядок слів','Dutch word order'],[
'В обычном главном предложении личная форма глагола стоит на втором месте. Если первым стоит обстоятельство времени или места, подлежащее следует за глаголом: Morgen werk ik thuis. В придаточном с omdat или dat глагол обычно находится в конце: omdat ik thuis werk.',
'In een gewone hoofdzin staat de persoonsvorm op de tweede plaats. Staat tijd of plaats vooraan, dan volgt het onderwerp na de persoonsvorm: Morgen werk ik thuis. In een bijzin met omdat of dat staat het werkwoord meestal achteraan: omdat ik thuis werk.',
'У звичайному головному реченні особова форма дієслова стоїть на другому місці. Якщо на початку обставина часу або місця, підмет іде за дієсловом: Morgen werk ik thuis. У підрядному з omdat або dat дієслово зазвичай наприкінці: omdat ik thuis werk.',
'In a normal main clause the finite verb occupies the second position. If a time or place phrase comes first, the subject follows the verb: Morgen werk ik thuis. In a subordinate clause with omdat or dat the verb usually goes at the end: omdat ik thuis werk.'],['Ik werk morgen thuis.','Morgen werk ik thuis.','Ik blijf thuis omdat ik ziek ben.','Zij zegt dat ze morgen komt.'],[('Morgen / ik / ga / naar school.','Morgen ga ik naar school.'),('Vandaag / zij / werkt / thuis.','Vandaag werkt zij thuis.'),('omdat / ik / moe / ben','omdat ik moe ben'),('dat / hij / morgen / komt','dat hij morgen komt'),('Na het eten / wij / wandelen.','Na het eten wandelen wij.'),('In Amsterdam / mijn broer / woont.','In Amsterdam woont mijn broer.')]),
('al-nog-net-pas','A2–B1',['Al, nog, net и pas','Al, nog, net en pas','Al, nog, net і pas','Al, nog, net and pas'],[
'Al часто означает «уже», nog — «ещё», net — «только что», pas — «только» с акцентом на поздний момент или небольшое количество. Сравните: Ik ben net thuisgekomen (только что), Ik ben pas om tien uur thuisgekomen (только в десять). Nog niet — ещё нет.',
'Al betekent vaak dat iets al gebeurd is, nog dat iets voortduurt, net dat iets kort geleden gebeurde en pas benadrukt een laat moment of kleine hoeveelheid. Vergelijk: Ik ben net thuisgekomen; Ik ben pas om tien uur thuisgekomen. Nog niet betekent dat iets nog niet gebeurd is.',
'Al часто означає «вже», nog — «ще», net — «щойно», pas — «лише» з наголосом на пізньому моменті або малій кількості. Порівняйте: Ik ben net thuisgekomen (щойно); Ik ben pas om tien uur thuisgekomen (лише о десятій). Nog niet — ще ні.',
'Al often means already, nog still/yet, net just now, and pas only, often emphasising a late moment or small amount. Compare: Ik ben net thuisgekomen (just now); Ik ben pas om tien uur thuisgekomen (not until ten). Nog niet means not yet.'],['Ik heb al gegeten.','Ik heb nog niet gegeten.','Ik ben net klaar.','Ik kan pas om zes uur komen.'],[('Ik heb ___ gegeten. (already)','al'),('Hij is ___ niet klaar. (not yet)','nog'),('Ze is ___ aangekomen. (just now)','net'),('De winkel gaat ___ om tien uur open. (not until)','pas'),('Wil je ___ koffie? (more)','nog'),('Ik woon hier ___ twee weken. (only)','pas')])
]

def build(root,site,D,route,link,head,header,footer):
    root=Path(root)
    raw=subprocess.check_output(['node','-e',"const fs=require('fs'),vm=require('vm'); console.log(JSON.stringify(vm.runInNewContext(fs.readFileSync('video-lessons-data.js','utf8')+';VIDEO_LESSONS').filter(x=>x.published===true)))"],cwd=root,text=True)
    videos=json.loads(raw)
    words_raw=subprocess.check_output(['node','-e',"const fs=require('fs'),vm=require('vm');const ctx=vm.createContext({smartWords:[]});for(const f of fs.readdirSync('.').filter(x=>/^vocabulary-a1-b1-.*[.]js$/.test(x)).sort())vm.runInContext(fs.readFileSync(f,'utf8'),ctx);console.log(JSON.stringify(ctx.smartWords))"],cwd=root,text=True)
    vocab_bank={w['term']:w for w in json.loads(words_raw)}
    vocab_sets={'a1':['de familie','het gezin','de vader','de moeder','het kind','de school','het huis','de tafel','de stoel','de fiets','de bus','de supermarkt','de straat','de naam','de telefoon','het bed'],
                'a2':['het rijbewijs','de vergunning','de inschrijving','het paspoort','de stage','stofzuigen','dweilen','strijken','uitpakken','inpakken','de bocht','de rotonde','de afslag','de snelweg','de file','het tankstation']}

    routes=['','about','dictionary','practice']
    def r(l,k=''):return ('' if l=='ru' else l+'/')+(k+'/' if k else '')
    def a(l,k,label,cls=''):return f'<a class="{cls}" href="{e(r(l,k) or "./")}">{e(label)}</a>'
    def levlinks(l):
        c=COPY[l]
        return '<section class="panel stack level-choice"><h2>'+e(c['choose'])+'</h2><div class="level-choice-grid">'+''.join(a(l,'test/'+v.lower(),v,'level-choice-card') for v in LEVELS)+'</div></section>'
    def nav(l):
        c=COPY[l]
        return '<nav class="actions learning-links">'+a(l,'',c['full'],'link-button')+a(l,'grammar',c['grammar'],'link-button')+a(l,'videos',c['video'],'link-button')+'</nav>'
    def cards(l,items):
        return '<div class="seo-material-list">'+''.join(f'<a class="panel stack" href="{e(r(l,k))}"><span class="tag">{e(level)}</span><h2>{e(t)}</h2><p>{e(d)}</p></a>' for k,t,d,level in items)+'</div>'
    def schema(l,k,t,desc):
        nodes=[]
        if not k:nodes=[{"@context":"https://schema.org","@type":"WebSite","name":"Nederlandse Les","url":site,"inLanguage":l},{"@context":"https://schema.org","@type":"Organization","name":"Nederlandse Les","url":site}]
        else:nodes=[{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Nederlandse Les","item":site+r(l)},{"@type":"ListItem","position":2,"name":t,"item":site+r(l,k)}]}]
        return ''.join('<script type="application/ld+json">'+json.dumps(x,ensure_ascii=False).replace('<','\\u003c')+'</script>' for x in nodes)
    def meta(l,k,t,desc,app=False):
        h=head(l,False)
        h=re.sub(r'<base id="site-base" href="[^"]+">',f'<base id="site-base" href="{("../"*r(l,k).count("/")) or "./"}">',h)
        h=re.sub(r'<title>.*?</title>',lambda _:f'<title>{e(t)} | Nederlandse Les</title>',h)
        h=re.sub(r'(<meta (?:name|property)="(?:description|twitter:description|og:description)" content=")[^"]*(">)',lambda m:m[1]+e(desc)+m[2],h)
        h=re.sub(r'(<meta (?:name|property)="(?:twitter:title|og:title)" content=")[^"]*(">)',lambda m:m[1]+e(t+' | Nederlandse Les')+m[2],h)
        h=re.sub(r'(<meta property="og:url" content=")[^"]*(">)',lambda m:m[1]+site+r(l,k)+m[2],h)
        h=re.sub(r'(<link rel="canonical" href=")[^"]*(">)',lambda m:m[1]+site+r(l,k)+m[2],h)
        h=re.sub(r'(<link rel="alternate" hreflang="([^"]+)" href=")[^"]*(">)',lambda m:m[1]+site+r('ru' if m[2]=='x-default' else m[2],k)+m[3],h)
        return h+schema(l,k,t,desc)
    def write(l,k,t,desc,content,attr=''):
        app=bool(attr)
        if app:
            home=(root/r(l)/'index.html').read_text(encoding='utf-8')
            scripts=''.join(re.findall(r'<(?:script defer src="[^"]+"></script>|link rel="stylesheet" href="(?:study-links|video-lessons|winter)\.css[^"]*">)',home))
            scripts=re.sub(r'<script defer src="(?:analytics-config\.js|traffic\.js)[^"]*"></script>','',scripts)
            html=meta(l,k,t,desc)+scripts+'</head><body data-route-lang="'+l+'" '+attr+'>'+header(l,False)+'<main id="app" tabindex="-1"><section class="panel stack static-entry">'+content+'</section></main>'+footer(l,False)+'<div id="toast" role="status" aria-live="polite" hidden></div></body></html>'
        else:
            html=meta(l,k,t,desc)+'</head><body class="about-page learn-page">'+header(l,k)+'<main class="methodology"><div class="stack">'+nav(l)+content+'</div></main>'+footer(l,k)+'</body></html>'
        p=root/r(l,k)/'index.html';p.parent.mkdir(parents=True,exist_ok=True);p.write_text(html+'\n',encoding='utf-8')
    for l in LANGS:
        c=COPY[l];ix=LANGS.index(l)
        def local(v):return v.get(l,v.get('nl','')) if isinstance(v,dict) else str(v or '')
        home=root/r(l)/'index.html';s=home.read_text(encoding='utf-8')
        s=s.replace('</head>',schema(l,'','Nederlandse Les',D[l]['desc'])+'</head>',1)
        s=s.replace('<p id="loading"',levlinks(l)+nav(l)+'<p id="loading"',1)
        home.write_text(s,encoding='utf-8')
        for i,v in enumerate(LEVELS):
            k='test/'+v.lower()
            t=c['test']+' '+v
            desc=c['desc']+' '+c['levels'][i]
            write(l,k,t,desc,'<h1>'+e(t)+'</h1><p>'+e(desc)+'</p><p>'+e(c['scope'])+'</p>'+levlinks(l)+nav(l)+'<p role="status">'+e(D[l]['loading'])+'</p><noscript>'+e(D[l]['js'])+'</noscript>',f'data-route-level="{v}"')
        items=[('videos/'+x['id'],x['title'],x['description'][l],x['level']) for x in videos]
        write(l,'videos',c['video'],c['vdesc'],'<h1>'+e(c['video'])+'</h1><p>'+e(c['vdesc'])+'</p>'+cards(l,items), 'data-route-video="1"')
        for x in videos:
            k='videos/'+x['id'];t=x['title']+' · '+x['level'];desc=x['description'][l]+' '+c['vdesc']
            vocab=''.join('<div><strong lang="nl">'+e(w['term'])+'</strong><p>'+e(local(w['meanings']))+'</p><p lang="nl">'+e(local(w.get('example')))+'</p></div>' for w in x['vocabulary'])
            warm=''.join('<li lang="nl">'+e(local(q))+'</li>' for q in x.get('warmup',[]))
            content='<h1 lang="nl">'+e(t)+'</h1><p>'+e(desc)+'</p><p lang="nl">'+e(local(x.get('background','')))+'</p><p>'+e(c['source'])+': <a href="'+e(x['sourceUrl'])+'">'+e(x['publisher'])+'</a></p><h2>'+e(c['warm'])+'</h2><ul>'+warm+'</ul><h2>'+e(c['vocab'])+'</h2><div class="seo-examples">'+vocab+'</div>'+a(l,'videos',c['video'],'link-button')
            write(l,k,t,desc,content,f'data-route-video="{x["id"]}"')
        grammar_items=[('grammar/'+slug,t[ix],ex[ix],lev) for slug,lev,t,ex,_,_ in GRAMMAR]+[('woorden/'+v,c['words']+' '+v.upper(),c['vocab'],v.upper()) for v in vocab_sets]
        for v,terms in vocab_sets.items():
            wtitle=c['words']+' '+v.upper()
            desc=c['vocab']+' · '+v.upper()+' · '+c['examples']
            selected=[vocab_bank[t] for t in terms]
            blocks=''.join('<div><strong lang="nl">'+e(w['term'])+'</strong><p>'+e(w['meanings'][l])+'</p><p lang="nl">'+e(w['examples'][0])+'</p></div>' for w in selected)
            exercise=''.join('<article><p>'+e(w['meanings'][l])+'</p><details><summary>'+e(c['answer'])+'</summary><p lang="nl"><strong>'+e(w['term'])+'</strong></p><p lang="nl">'+e(w['examples'][-1])+'</p></details></article>' for w in selected[::2])
            content='<section class="panel stack"><h1>'+e(wtitle)+'</h1><p>'+e(desc)+'</p><div class="seo-examples">'+blocks+'</div></section><section class="panel stack seo-exercise"><h2>'+e(c['practice'])+'</h2>'+exercise+'</section>'+a(l,'dictionary',c['vocab'],'link-button')+a(l,'practice',c['practice'],'link-button')+levlinks(l)
            write(l,'woorden/'+v,wtitle,desc,content)

        write(l,'grammar',c['grammar'],c['gdesc'],'<h1>'+e(c['grammar'])+'</h1><p>'+e(c['gdesc'])+'</p>'+cards(l,grammar_items))
        for slug,lev,t,ex,examples,questions in GRAMMAR:
            content='<section class="panel stack"><p class="eyebrow">'+lev+'</p><h1>'+e(t[ix])+'</h1><p>'+e(ex[ix])+'</p><h2>'+e(c['examples'])+'</h2><ul>'+''.join('<li lang="nl">'+e(q)+'</li>' for q in examples)+'</ul></section><section class="panel stack seo-exercise"><h2>'+e(c['practice'])+'</h2>'+''.join('<article><p lang="nl">'+e(q)+'</p><details><summary>'+e(c['answer'])+'</summary><p lang="nl"><strong>'+e(ans)+'</strong></p></details></article>' for q,ans in questions)+'</section>'+levlinks(l)+a(l,'grammar',c['grammar'],'link-button')
            write(l,'grammar/'+slug,t[ix],ex[ix],content)
    allroutes=routes+['test/'+v.lower() for v in LEVELS]+['videos']+['videos/'+x['id'] for x in videos]+['grammar']+['grammar/'+x[0] for x in GRAMMAR]+['woorden/'+v for v in vocab_sets]
    (root/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('  <url><loc>'+site+r(l,k)+'</loc></url>\n' for l in LANGS for k in allroutes)+'</urlset>\n',encoding='utf-8')
