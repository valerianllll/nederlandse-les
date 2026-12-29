'use strict';
// Local-only vocabulary and practice. Storage is independent of test state and analytics.
// A storage adapter can later be replaced without changing the report or practice UI.
Object.assign(WORDS,{
 studyDictionary:['Mijn woordenlijst','Мой словарь','Мій словник','My vocabulary'],
 studyPractice:['Woorden oefenen','Тренировать слова','Тренувати слова','Practise vocabulary'],
 studyAdd:['Toevoegen aan woordenlijst','Добавить в словарь','Додати до словника','Add to vocabulary'],
 studyAdded:['Toegevoegd aan woordenlijst','Добавлено в словарь','Додано до словника','Added to vocabulary'],
 studyTotalWords:['Woorden totaal','Всего слов','Усього слів','Total words'],
 studyStatusNew:['Nieuw','Новое','Нове','New'],
 studyStatusLearning:['Aan het leren','Учу','Вчу','Learning'],
 studyStatusKnown:['Ken ik','Знаю','Знаю','Known'],
 studyDueTitle:['Vandaag herhalen','К повторению сегодня','До повторення сьогодні','Due today'],
 studyDueStart:['Vandaag herhalen','Повторить сегодня','Повторити сьогодні','Review today'],
 studyDueScope:['Te herhalen vandaag','На сегодня','На сьогодні','Due today'],
 studyDueNow:['Tijd om te herhalen','Пора повторить','Час повторити','Ready to review'],
 studyReviewToday:['vandaag','сегодня','сьогодні','today'],
 studyReviewTomorrow:['morgen','завтра','завтра','tomorrow'],
 studyNewAvailable:['Je kunt dit woord nu oefenen','Можно тренировать сейчас','Можна тренувати зараз','Ready to practise now'],
 studyOpenPractice:['Oefenen','Открыть тренировку','Відкрити тренування','Open practice'],
 studyNextReview:['Volgende herhaling','Следующее повторение','Наступне повторення','Next review'],
 studyDueHint:['Nieuwe kaarten en kaarten waarvan de herhaaldatum is bereikt. Een moeilijk antwoord brengt de kaart sneller terug.','Новые слова и карточки, срок повторения которых подошёл. Сложные слова возвращаются раньше.','Нові слова й картки, термін повторення яких настав. Складні слова повертаються раніше.','New cards and cards whose review date has arrived. Difficult cards come back sooner.'],
 studyDueEmpty:['Alles voor vandaag is herhaald.','На сегодня всё повторено.','На сьогодні все повторено.','You’re all caught up for today.'],
 studyDueScheduleHint:['Bij een goed antwoord op een geplande herhaling wordt de pauze langer. Extra oefenen vóór de datum stelt de herhaling niet uit.','Уверенный ответ в день повторения увеличивает интервал. Дополнительная тренировка раньше срока не отодвигает дату.','Впевнена відповідь у день повторення збільшує інтервал. Додаткова практика раніше терміну не відкладає дату.','A confident answer at a scheduled review increases the interval. Extra practice before the date does not postpone it.'],
 studyRegularPractice:['Vrij oefenen','Обычная тренировка','Звичайне тренування','Free practice'],
 studyStatusHint:['Na drie zelfverzekerde antwoorden op rij ken je het woord. Een lastig antwoord zet het terug bij de leerwoorden.','Три уверенных ответа подряд — статус «Знаю». Сложный ответ возвращает слово в «Учу».','Три впевнені відповіді поспіль — статус «Знаю». Складна відповідь повертає слово до «Вчу».','Three confident answers in a row mark a word as known. A difficult answer returns it to learning.'],
 studyTopicLabel:['Onderwerp','Тема','Тема','Topic'],
 studyNoTopic:['Zonder onderwerp','Без темы','Без теми','No topic'],
 studyAllTopics:['Alle onderwerpen','Все темы','Усі теми','All topics'],
 studyPracticeTopic:['Oefen dit onderwerp','Тренировать тему','Тренувати тему','Practise topic'],
 studyPracticeScope:['Onderwerp voor deze ronde','Тема тренировки','Тема тренування','Practice topic'],
 studyTopicEmpty:['Geen woorden voor dit onderwerp.','В этой теме пока нет слов.','У цій темі ще немає слів.','No saved words for this topic.'],
 studySmartHint:['Nieuwe en leerwoorden krijgen voorrang. Bekende woorden komen minder vaak terug; moeilijke kaarten kunnen één keer extra verschijnen.','Сначала новые слова и слова в изучении. Знакомые встречаются реже, а сложные могут повториться ещё раз.','Спочатку нові слова та слова у вивченні. Відомі трапляються рідше, а складні можуть повторитися ще раз.','New and learning words come first. Known words appear less often, and difficult cards may appear once more.'],
 studyReviewCard:['Herhaling','Повторение','Повторення','Review'],
 studyExport:['CSV downloaden','Экспорт CSV','Експорт CSV','Export CSV'],
 studyExportError:['Downloaden is niet gelukt. Probeer het opnieuw.','Не удалось выгрузить словарь. Попробуйте ещё раз.','Не вдалося вивантажити словник. Спробуйте ще раз.','Unable to download your vocabulary. Please try again.'],
 studyExportWord:['Woord (NL)','Слово (NL)','Слово (NL)','Word (NL)'],
 studyExportMeaning:['Betekenis','Перевод / значение','Переклад / значення','Translation / meaning'],
 studyExportExample:['Voorbeeld','Пример','Приклад','Example'],
 studyExportStatus:['Status','Статус','Статус','Status'],
 studyRoundAttempts:['Kaarten (met herhalingen)','Карточек (с повторами)','Карток (з повторами)','Cards (including reviews)'],
 studyNextStepPrompt:['Bewaar lastige uitdrukkingen in je woordenlijst en oefen ze.','Сохраните слабые конструкции в словарь и потренируйте их.','Збережіть складні конструкції у словнику й потренуйте їх.','Save the expressions you struggled with and practise them.'],
 studyNextStepAdd:['Voeg lastige uitdrukkingen toe','Добавить слабые в словарь','Додати складні вирази до словника','Save weak expressions'],
 studyToastDictionary:['Naar woordenlijst','К словарю','До словника','Vocabulary'],
 studyToastPractice:['Oefenen','Тренировать','Тренувати','Practise'],
 studyBatchTitle:['Woorden en uitdrukkingen om te oefenen','Слова и выражения для практики','Слова й вирази для практики','Words and expressions to practise'],
 studyBatchHint:['Kies wat je wilt onthouden uit je foutenanalyse. Bewaar de keuzes in je eigen woordenlijst en oefen ze meteen.','Выберите полезные выражения из ваших ошибок. Сохраните их в личном словаре и сразу потренируйте.','Оберіть корисні вирази зі своїх помилок. Збережіть їх у власному словнику й одразу потренуйте.','Choose useful expressions from your errors. Save them to your vocabulary and practise straight away.'],
 studyBatchEmpty:['Geen uitdrukkingen uit beantwoorde fouten om te bewaren. Je kunt zelf woorden aan je woordenlijst toevoegen.','Нет выражений из допущенных ошибок для сохранения. Вы можете добавить слова вручную.','Немає виразів із допущених помилок для збереження. Ви можете додати слова вручну.','No expressions from answered errors to save. You can add words manually.'],
 studyBatchSelected:['Geselecteerd','Выбрано','Вибрано','Selected'],
 studyBatchAddSelected:['Selectie toevoegen','Добавить выбранные','Додати вибрані','Add selected'],
 studyBatchAddAll:['Alle aandachtspunten toevoegen','Добавить все слабые','Додати всі слабкі','Add all weak items'],
 studyBatchAddPractice:['Toevoegen en oefenen','Добавить и тренировать','Додати й тренувати','Add and practise'],
 studyBatchScope:['Woorden uit je rapport','Слова из отчёта','Слова зі звіту','Words from your report'],
 studyBatchReady:['Deze uitdrukkingen staan al in je woordenlijst.','Эти выражения уже в вашем словаре.','Ці вирази вже у вашому словнику.','These expressions are already in your vocabulary.'],
 studySourceLabel:['Herkomst','Источник','Джерело','Source'],
 studySourceAll:['Alle bronnen','Все источники','Усі джерела','All sources'],
 studyAlreadySaved:['Al in je woordenlijst','Уже в словаре','Уже у словнику','Already in your vocabulary'],
 studyOpenDictionary:['Naar woordenlijst','Перейти к словарю','Перейти до словника','Go to vocabulary'],
 studyConfident:['Ik wist het','Ответил(а) уверенно','Відповів(-ла) впевнено','I knew it'],
 studyDifficult:['Het was lastig','Было сложно','Було складно','It was difficult'],
 studyRoundTotal:['Kaarten in deze ronde','Карточек всего','Карток усього','Cards in this round'],
 studyRoundConfident:['Zelfverzekerd','Уверенно','Впевнено','Confident'],
 studyRoundDifficult:['Lastig / wist ik niet','Сложно / не знаю','Складно / не знаю','Difficult / did not know'],
 studyRateAnswer:['Hoe goed wist je het antwoord?','Как вы справились с ответом?','Як ви впоралися з відповіддю?','How well did you know the answer?'],
 studyRelated:['Onthoud deze uitdrukking','Запомните эту конструкцию','Запам’ятайте цей вираз','Remember this expression'],
 studyLocal:['Je woordenlijst blijft in deze browser, ook als je de test opnieuw maakt.','Словарь сохраняется в этом браузере, даже если вы начнёте новый тест.','Словник зберігається в цьому браузері, навіть якщо почнете новий тест.','Your vocabulary stays in this browser, even when you start a new test.'],
 studyStorageWarning:['Opslaan lukt niet. Wijzigingen blijven alleen in dit geopende tabblad.','Не удалось сохранить словарь. Изменения останутся только в этой открытой вкладке.','Не вдалося зберегти словник. Зміни залишаться лише в цій відкритій вкладці.','Could not save your vocabulary. Changes remain only in this open tab.'],
 studyCorrupt:['Een deel van de opgeslagen woordenlijst kon niet worden gelezen.','Часть сохранённого словаря не удалось восстановить.','Частину збереженого словника не вдалося відновити.','Part of your saved vocabulary could not be restored.'],
 studyManual:['Zelf een woord toevoegen','Добавить слово вручную','Додати слово вручну','Add a word manually'],
 studyEmptyTitle:['Je woordenlijst is nog leeg','Ваш словарь пока пуст','Ваш словник поки порожній','Your vocabulary is empty'],
 studyEmpty:['Bewaar een uitdrukking uit een fout in je rapport of voeg zelf een Nederlands woord toe.','Сохраните выражение из разбора ошибок или добавьте нидерландское слово самостоятельно.','Збережіть вираз із розбору помилок або додайте нідерландське слово самостійно.','Save an expression from your error review or add a Dutch word yourself.'],
 studyOne:['Je kunt al met één woord oefenen. Voeg meer woorden toe voor een afwisselende oefening.','Можно тренироваться уже с одним словом. Добавьте ещё слова, чтобы тренировка была разнообразнее.','Можна тренуватися вже з одним словом. Додайте ще слова для різноманітнішої практики.','You can practise with one word already. Add more words for a varied session.'],
 studyTerm:['Woord of uitdrukking (Nederlands)','Слово или выражение (нидерландский)','Слово або вираз (нідерландська)','Word or expression (Dutch)'],
 studyMeaning:['Vertaling / betekenis','Перевод / значение','Переклад / значення','Translation / meaning'],
 studyMeaningLang:['Taal van de betekenis','Язык перевода','Мова перекладу','Meaning language'],
 studyExample:['Voorbeeldzin (optioneel)','Пример (необязательно)','Приклад (необов’язково)','Example sentence (optional)'],
 studyTopic:['Onderwerp (optioneel)','Тема (необязательно)','Тема (необов’язково)','Topic (optional)'],
 studySourceManual:['Zelf toegevoegd','Добавлено вручную','Додано вручну','Added manually'],
 studySourceTest:['Uit een testfout','Из ошибки теста','Із помилки тесту','From a test error'],
 studySourceDemo:['Uit het voorbeeldrapport','Из примера отчёта','Із прикладу звіту','From the sample report'],
 studyEdit:['Bewerken','Редактировать','Редагувати','Edit'],
 studyDelete:['Verwijderen','Удалить','Видалити','Delete'],
 studyDeleteConfirm:['Dit woord uit je woordenlijst verwijderen?','Удалить эту запись из словаря?','Видалити цей запис зі словника?','Remove this entry from your vocabulary?'],
 studySave:['Opslaan','Сохранить','Зберегти','Save'],
 studyCancel:['Annuleren','Отмена','Скасувати','Cancel'],
 studySaved:['Opgeslagen','Сохранено','Збережено','Saved'],
 studyRequired:['Vul een Nederlands woord en de betekenis in.','Введите нидерландское слово и его значение.','Введіть нідерландське слово та його значення.','Enter a Dutch word and its meaning.'],
 studyDuplicate:['Deze combinatie staat al in je woordenlijst.','Такое слово с этим значением уже есть в словаре.','Таке слово з цим значенням уже є у словнику.','This word and meaning are already in your vocabulary.'],
 studyRemoved:['Verwijderd','Удалено','Видалено','Removed'],
 studyBackHome:['Naar de startpagina','На главную','На головну','Back to home'],
 studyBackReport:['Terug naar het rapport','Вернуться к отчёту','Повернутися до звіту','Back to report'],
 studyBackDictionary:['Terug naar woordenlijst','Вернуться к словарю','Повернутися до словника','Back to vocabulary'],
 studyEntries:['Opgeslagen woorden en uitdrukkingen','Сохранённые слова и выражения','Збережені слова й вирази','Saved words and expressions'],
 studySearch:['Zoeken in je woordenlijst','Поиск по словарю','Пошук у словнику','Search your vocabulary'],
 studyNoMatches:['Geen woorden gevonden.','Ничего не найдено.','Нічого не знайдено.','No matching words.'],
 studyModes:['Kies een oefenvorm','Выберите режим тренировки','Оберіть режим тренування','Choose a practice mode'],
 studyFlashcards:['Flitskaarten','Карточки','Картки','Flashcards'],
 studyFlashcardsDesc:['Onthoud en controleer jezelf.','Вспоминайте и проверяйте себя.','Пригадуйте й перевіряйте себе.','Recall and check yourself.'],
 studyChoices:['Meerkeuze','Выбор из вариантов','Вибір з варіантів','Multiple choice'],
 studyChoicesDesc:['Kies het juiste antwoord.','Выберите правильный ответ.','Виберіть правильну відповідь.','Choose the correct answer.'],
 studyTyping:['Antwoord typen','Ввод ответа','Введення відповіді','Type an answer'],
 studyTypingDesc:['Schrijf het antwoord zelf.','Напишите ответ самостоятельно.','Напишіть відповідь самостійно.','Write the answer yourself.'],
 studyShowAnswer:['Toon het antwoord','Показать ответ','Показати відповідь','Show answer'],
 studyCardKnow:['Ken ik','Знаю','Знаю','I know it'],
 studyCardLearning:['Nog aan het leren','Ещё учу','Ще вчу','Still learning'],
 studyChoiceCorrect:['Goed!','Правильно!','Правильно!','Correct!'],
 studyChoiceIncorrect:['Niet juist','Неправильно','Неправильно','Incorrect'],
 studyChoiceUnknown:['Nog niet geleerd','Ещё учу','Ще вчу','Still learning'],
 studyChoiceModel:['Juiste antwoord op deze kaart','Правильный вариант в этой карточке','Правильний варіант у цій картці','Correct answer for this card'],
 studyChoiceFallback:['Er zijn te weinig verschillende opties. Gebruik deze kaart om jezelf te testen.','Недостаточно разных вариантов. Вспомните ответ как на обычной карточке.','Недостатньо різних варіантів. Пригадайте відповідь як на звичайній картці.','Not enough distinct choices. Use this card to test yourself.'],
 studyRoundKnown:['Goed / wist ik','Знаю / правильно','Знаю / правильно','Known / correct'],
 studyRoundLearning:['Nog leren / fouten','Ещё учу / ошибки','Ще вчу / помилки','Still learning / incorrect'],
 studyDirections:['Kies de oefenrichting','Выберите направление тренировки','Оберіть напрям тренування','Choose a practice direction'],
 studyNlMeaning:['Nederlands → betekenis','Нидерландский → перевод','Нідерландська → переклад','Dutch → meaning'],
 studyMeaningNl:['Betekenis → Nederlands','Перевод → нидерландский','Переклад → нідерландська','Meaning → Dutch'],
 studyRecallMeaning:['Wat betekent dit?','Как переводится это слово или выражение?','Як перекладається це слово чи вираз?','What does this mean?'],
 studyRecallNL:['Hoe zeg je dit in het Nederlands?','Как это сказать по-нидерландски?','Як це сказати нідерландською?','How do you say this in Dutch?'],
 studyAnswer:['Jouw antwoord','Ваш ответ','Ваша відповідь','Your answer'],
 studyCheck:['Bekijk het antwoord','Проверить ответ','Перевірити відповідь','Check answer'],
 studyReveal:['Ik weet het niet','Не знаю','Не знаю','I don’t know'],
 studyModel:['Mogelijk juist antwoord','Возможный правильный ответ','Можлива правильна відповідь','Possible correct answer'],
 studySelfCheck:['Vergelijk zelf: ook andere correcte formuleringen zijn mogelijk.','Сравните сами: другие правильные формулировки тоже возможны.','Порівняйте самі: інші правильні формулювання також можливі.','Compare your answer yourself: other correct phrasings are possible.'],
 studyCard:['Kaart','Карточка','Картка','Card'],
 studyFinish:['Oefening afronden','Завершить тренировку','Завершити тренування','Finish practice'],
 studyDone:['Oefening afgerond','Тренировка завершена','Тренування завершено','Practice complete'],
 studyAgain:['Nog een ronde oefenen','Потренироваться ещё раз','Потренуватися ще раз','Practise another round'],
 studyReviewed:['Kaarten bekeken','Карточек просмотрено','Карток переглянуто','Cards reviewed'],
 studySummary:['Je resultaat in het kort','Ваш результат простыми словами','Ваш результат простими словами','Your result at a glance'],
 studyStrength:['Wat al goed gaat','Что уже получается','Що вже виходить','What is going well'],
 studyWeakness:['Wat extra aandacht verdient','Что стоит подтянуть','Що варто підтягнути','What needs more attention'],
 studyNoStrong:['Er is nog geen onderdeel met voldoende antwoorden en minstens 75% goed.','Пока нет компетенции с достаточным числом ответов и результатом от 75%.','Поки немає компетенції з достатньою кількістю відповідей і результатом від 75%.','No area with enough answers has reached 75% yet.'],
 studyLimited:['Er zijn nog te weinig antwoorden voor een stevige conclusie.','Пока недостаточно ответов для уверенного вывода.','Поки недостатньо відповідей для впевненого висновку.','There are too few answers for a strong conclusion.'],
 studyNoWeak:['In de beantwoorde vragen zien we geen fouten. Blijf oefenen op je huidige niveau.','В отвеченных заданиях ошибок нет. Продолжайте практиковаться на своём уровне.','У завданнях, на які ви відповіли, помилок немає. Продовжуйте практикуватися на своєму рівні.','No errors were observed in the answered questions. Keep practising at your current level.'],
 studyBased:['Gebaseerd op de laatste poging per niveau. Een vaardigheid met minder dan vier antwoorden is voorlopig niet gerangschikt.','По последней попытке каждого уровня. Компетенции с менее чем четырьмя ответами пока не сравниваются.','За останньою спробою кожного рівня. Компетенції, у яких менше чотирьох відповідей, поки не порівнюються.','Based on the latest attempt per level. Areas with fewer than four answers are not ranked.'],
 studyNext:['Wat nu?','Что делать дальше','Що робити далі','What to do next'],
 studyPlanLink:['Bekijk je oefenplan','Посмотреть план занятий','Переглянути план занять','View your study plan'],
 studyStartWith:['Begin met','Начните с темы','Почніть із теми','Start with'],
 studyPlanTitle:['Oefenplan voor 7–14 dagen','План занятий на 7–14 дней','План занять на 7–14 днів','7–14 day study plan'],
 studyDays1:['Dag 1–3','Дни 1–3','Дні 1–3','Days 1–3'],
 studyDays2:['Dag 4–7','Дни 4–7','Дні 4–7','Days 4–7'],
 studyDays3:['Dag 8–14 (optioneel)','Дни 8–14 (по желанию)','Дні 8–14 (за бажанням)','Days 8–14 (optional)'],
 studyPlan1:['Lees de uitleg bij je belangrijkste fouten. Schrijf drie eigen voorbeelden en bewaar bruikbare uitdrukkingen. Oefen 10–15 minuten per dag.','Прочитайте объяснения основных ошибок. Составьте три своих примера и сохраните полезные выражения. Занимайтесь по 10–15 минут в день.','Прочитайте пояснення головних помилок. Складіть три власні приклади та збережіть корисні вирази. Займайтеся по 10–15 хвилин на день.','Read the explanations for your main errors. Write three examples of your own and save useful expressions. Practise for 10–15 minutes a day.'],
 studyPlan2:['Oefen de overige aandachtspunten en herhaal je woordenlijst in beide richtingen. Gebruik de woorden in eigen zinnen.','Отработайте остальные приоритетные темы и повторите слова в обе стороны. Используйте выражения в своих предложениях.','Опрацюйте інші пріоритетні теми й повторіть слова в обох напрямках. Уживайте вирази у власних реченнях.','Practise the other priority topics and review your vocabulary in both directions. Use the expressions in your own sentences.'],
 studyPlan3:['Herhaal lastige kaarten zonder naar de antwoorden te kijken. Oefen met nieuwe korte teksten of audio en kijk opnieuw naar je foutenanalyse.','Повторите сложные карточки без подсказок. Поработайте с новыми короткими текстами или аудио и снова посмотрите разбор ошибок.','Повторіть складні картки без підказок. Попрацюйте з новими короткими текстами чи аудіо та знову перегляньте розбір помилок.','Review difficult cards without looking at the answers. Practise with new short texts or audio and revisit your error analysis.'],
 studyPlanGood2:['Oefen nieuwe uitdrukkingen in beide richtingen en maak eigen zinnen.','Тренируйте новые выражения в обе стороны и составляйте свои примеры.','Тренуйте нові вирази в обох напрямках і складайте власні приклади.','Practise new expressions in both directions and make your own example sentences.'],
 studyPlanGood3:['Lees of beluister nieuw materiaal op je niveau en controleer wat je zonder hulp begrijpt.','Читайте или слушайте новый материал своего уровня и проверяйте, что понятно без подсказок.','Читайте або слухайте новий матеріал свого рівня й перевіряйте, що зрозуміло без підказок.','Read or listen to new material at your level and check what you understand without help.'],
 studyPlanNoErrors:['Kies nieuwe teksten, audio of onderwerpen op je huidige niveau en bewaar nieuwe uitdrukkingen. Maak de test later opnieuw.','Подбирайте новые тексты, аудио или темы своего уровня и сохраняйте новые выражения. Позже пройдите тест снова.','Обирайте нові тексти, аудіо чи теми свого рівня та зберігайте нові вирази. Пізніше пройдіть тест знову.','Choose new texts, audio or topics at your current level and save new expressions. Retake the test later.'],
 studyPlanIncomplete:['Beantwoord meer vragen voor een persoonlijker oefenplan.','Ответьте на большее число заданий, чтобы получить более точный план.','Дайте відповіді на більше завдань, щоб отримати точніший план.','Answer more questions for a more personalised plan.'],
 studyRetake:['Maak de test over ongeveer 30 dagen opnieuw om te zien wat er veranderd is.','Пройдите тест снова примерно через 30 дней, чтобы увидеть изменения.','Пройдіть тест знову приблизно через 30 днів, щоб побачити зміни.','Retake the test in about 30 days to see what has changed.'],
 studyRetakeNote:['De volgende poging gebruikt een andere variant. Je woordenlijst blijft behouden.','Следующая попытка использует другой вариант. Ваш словарь сохранится.','Наступна спроба використовує інший варіант. Ваш словник збережеться.','The next attempt uses a different version. Your vocabulary is kept.'],
 studyCardLabel:['Leeruitdrukking','Выражение для изучения','Вираз для вивчення','Learning expression']
});
const StudyLanguages={nl:'Nederlands',ru:'Русский',uk:'Українська',en:'English'};
const STUDY_KEY='nederlandse-les-vocabulary-v1';
const STUDY_STATUS_LABELS={new:'studyStatusNew',learning:'studyStatusLearning',known:'studyStatusKnown'};
const STUDY_KNOWN_STREAK=3;
// Calendar-day spacing: no hourly formula, account or remote storage.
// Stage 0 is unlearned/relearning; stages 1–5 represent 1, 3, 7, 14 and 30 days.
const STUDY_INTERVALS=Object.freeze([1,1,3,7,14,30]);
function studyReviewDay(now,days=0){
 const date=new Date(now);date.setHours(0,0,0,0);date.setDate(date.getDate()+days);return date.getTime();
}
function studyValidTime(t){return Number.isFinite(t)&&t>=0&&t<8.63e15}
function studyDefaultProgress(){return {status:'new',streak:0,lastPractised:0,reviewStage:0,dueAt:0}}
function studyCleanProgress(raw){
 if(!raw||!Object.hasOwn(STUDY_STATUS_LABELS,raw.status))return studyDefaultProgress();
 const streak=Number.isInteger(raw.streak)?Math.max(0,Math.min(STUDY_KNOWN_STREAK,raw.streak)):0;
 const lastPractised=studyValidTime(raw.lastPractised)?raw.lastPractised:0;
 if(raw.status==='new')return studyDefaultProgress();
 // Legacy status/streak survive migration. Derive a first review date from the existing
 // last-practised timestamp only once; subsequent reads preserve the stored schedule.
 const hasSchedule=Number.isInteger(raw.reviewStage)&&raw.reviewStage>=0&&raw.reviewStage<STUDY_INTERVALS.length&&studyValidTime(raw.dueAt)&&raw.dueAt>0;
 const reviewStage=hasSchedule?raw.reviewStage:streak;
 const dueAt=hasSchedule?raw.dueAt:lastPractised?studyReviewDay(lastPractised,STUDY_INTERVALS[reviewStage]):0;
 return {status:streak>=STUDY_KNOWN_STREAK?'known':'learning',streak,lastPractised,reviewStage,dueAt};
}
function studyReviewProgress(raw,outcome,now=Date.now()){
 const previous=studyCleanProgress(raw);
 const streak=outcome==='confident'?Math.min(STUDY_KNOWN_STREAK,previous.streak+1):0;
 let reviewStage=previous.reviewStage,dueAt=previous.dueAt;
 if(outcome==='difficult'){reviewStage=0;dueAt=studyReviewDay(now,1);}
 else if(dueAt<=now){
  reviewStage=Math.min(STUDY_INTERVALS.length-1,reviewStage+1);
  dueAt=studyReviewDay(now,STUDY_INTERVALS[reviewStage]);
 }
 // Successful early practice (including a retry immediately after a mistake)
 // never advances the interval or postpones a scheduled review.
 return {status:streak>=STUDY_KNOWN_STREAK?'known':'learning',streak,lastPractised:now,reviewStage,dueAt};
}
function studyDueEntries(entries=vocabulary.entries,now=Date.now()){
 return entries.filter(e=>studyCleanProgress(e.progress).dueAt<=now);
}
function studyFormattedDate(timestamp){
 return new Intl.DateTimeFormat(lang,{day:'numeric',month:'short',year:'numeric'}).format(new Date(timestamp));
}
function studyNextReviewTime(entries=vocabulary.entries,now=Date.now()){
 const future=entries.map(e=>studyCleanProgress(e.progress).dueAt).filter(t=>t>now);
 return future.length?Math.min(...future):null;
}
// Presentation only: overdue cards are reviewable today; calendar dates use the device timezone.
function studyRelativeReviewDate(timestamp,now=Date.now()){
 if(timestamp<=now||studyReviewDay(timestamp)===studyReviewDay(now))return tr('studyReviewToday');
 if(studyReviewDay(timestamp)===studyReviewDay(now,1))return tr('studyReviewTomorrow');
 return studyFormattedDate(timestamp);
}
function studyDueEmptyMarkup(){
 const next=studyNextReviewTime();
 return '<p class="study-due-complete">'+esc(tr('studyDueEmpty'))+'</p>'+(next?'<p class="hint">'+esc(tr('studyNextReview')+': '+studyRelativeReviewDate(next))+'</p>':'');
}
function studyDueCardMarkup(entry,now=Date.now()){
 const progress=studyCleanProgress(entry.progress),due=progress.dueAt<=now;
 return '<small class="vocab-review-date'+(due?' is-due':progress.status==='known'?' known-review':'')+'">'+esc(due?tr('studyNewAvailable'):tr('studyNextReview')+': '+studyRelativeReviewDate(progress.dueAt,now))+'</small>';
}
function studyStatusName(e){return tr(STUDY_STATUS_LABELS[studyCleanProgress(e.progress).status])}
const studyNormalize=s=>String(s??'').normalize('NFKC').trim().replace(/\s+/g,' ').toLocaleLowerCase('nl');
function studyMeaning(entry,preferred){
 const language=entry.meanings[preferred]?preferred:Object.keys(StudyLanguages).find(l=>entry.meanings[l]);
 return {language,text:entry.meanings[language]??''};
}
function studyValidEntry(x){
 return x&&typeof x.id==='string'&&typeof x.term==='string'&&x.term.trim()&&x.meanings&&Object.keys(StudyLanguages).some(l=>typeof x.meanings[l]==='string'&&x.meanings[l].trim())&&typeof x.example==='string'&&typeof x.topic==='string'&&x.source&&['manual','test','demo','video'].includes(x.source.kind);
}
function studyCleanEntry(x){
 if(!studyValidEntry(x))return null;
 const meanings={};for(const l of Object.keys(StudyLanguages))if(typeof x.meanings[l]==='string'&&x.meanings[l].trim())meanings[l]=x.meanings[l].trim();
 const source=x.source.kind==='test'&&Number.isInteger(x.source.level)&&x.source.level>=0&&x.source.level<4&&[0,1,2].includes(x.source.variant)&&Number.isInteger(x.source.item)&&x.source.item>=0&&x.source.item<20?{kind:'test',level:x.source.level,variant:x.source.variant,item:x.source.item,attempt:[1,2].includes(x.source.attempt)?x.source.attempt:1}:x.source.kind==='demo'?{kind:'demo',index:Number(x.source.index)||0}:x.source.kind==='video'&&typeof x.source.lesson==='string'?{kind:'video',lesson:x.source.lesson.slice(0,80)}:{kind:'manual'};
 return {id:x.id,term:x.term.trim(),meanings,example:x.example,topic:x.topic,family:Object.prototype.hasOwnProperty.call(TOPIC_FAMILIES,x.family)?x.family:null,source,progress:studyCleanProgress(x.progress)};
}
function studySame(a,b){
 return studyNormalize(a.term)===studyNormalize(b.term)&&Object.keys(StudyLanguages).some(l=>a.meanings[l]&&b.meanings[l]&&studyNormalize(a.meanings[l])===studyNormalize(b.meanings[l]));
}
class LocalVocabulary{
 constructor(storage){this.storage=storage;this.entries=[];this.status='ok';this.corruptRaw=null}
 load(){
  try{
   const raw=this.storage.getItem(STUDY_KEY);if(!raw)return;
   const obj=JSON.parse(raw);
   if(obj?.version!==1||!Array.isArray(obj.entries)){this.status='corrupt';this.corruptRaw=raw;return}
   const ids=new Set();
   this.entries=obj.entries.map(studyCleanEntry).filter(x=>{if(!x||ids.has(x.id))return false;ids.add(x.id);return true});
   if(this.entries.length!==obj.entries.length){this.status='corrupt';this.corruptRaw=raw}
  }catch(e){this.status=e instanceof SyntaxError?'corrupt':'unavailable';if(e instanceof SyntaxError){try{this.corruptRaw=this.storage.getItem(STUDY_KEY)}catch{}}}
 }
 persist(){
  try{
   if(this.corruptRaw){this.storage.setItem(STUDY_KEY+'-recovery',this.corruptRaw);this.corruptRaw=null}
   this.storage.setItem(STUDY_KEY,JSON.stringify({version:1,entries:this.entries}));this.status='ok';return true
  }catch{this.status='unavailable';return false}
 }
 match(card,excluding=null){return this.entries.find(e=>e.id!==excluding&&studySame(e,card))}
 add(card){
  const found=this.match(card);if(found)return {duplicate:true,entry:found};
  const entry=studyCleanEntry({...card,id:crypto.randomUUID(),progress:studyDefaultProgress()});
  if(!entry)throw Error('Invalid vocabulary entry');
  this.entries.unshift(entry);const saved=this.persist();if(saved&&typeof NLStudyAnalytics!=='undefined')NLStudyAnalytics.word(entry);return {entry,saved}
 }
 update(id,card){
  const i=this.entries.findIndex(e=>e.id===id);if(i<0)return null;
  const prior=this.entries[i];
  const progress=studyNormalize(prior.term)===studyNormalize(card.term)?prior.progress:studyDefaultProgress();
  const entry=studyCleanEntry({...card,id,progress});if(!entry)return null;
  const found=this.match(entry,id);if(found)return {duplicate:true,entry:found};
  this.entries[i]=entry;return {entry,saved:this.persist()}
 }
 record(id,outcome){
  const entry=this.entries.find(e=>e.id===id);
  if(!entry||!['confident','difficult'].includes(outcome))return null;
  entry.progress=studyReviewProgress(entry.progress,outcome);
  return {entry,saved:this.persist()};
 }
 remove(id){const i=this.entries.findIndex(e=>e.id===id);if(i<0)return null;this.entries.splice(i,1);return {saved:this.persist()}}
}
let vocabulary=null,studyReturn='home',studyDraft=null,studyQuery='',studyRound=null,studyPracticeTopic='all',studyPracticeMode='flashcards';
let studyRenderedDay=null;
let studySourceFilter='all',studyPracticeIds=[],studyBatchState=null,studyBatchSelected=new Set(),studyToastIds=[];
function setupVocabulary(){
 try{vocabulary=new LocalVocabulary(localStorage);vocabulary.load()}
 catch{vocabulary=new LocalVocabulary({getItem(){throw Error()},setItem(){throw Error()}});vocabulary.status='unavailable'}
}
const DEMO_STUDY_CARDS=[
 {...STUDY_CARDS[0][1],family:learningFor(0,1).family},
 {term:'wachten op',meanings:{nl:'blijven totdat iemand of iets komt',ru:'ждать кого-либо или чего-либо',uk:'чекати на когось або щось',en:'to wait for'},example:'We wachten op de trein.',family:learningFor(1,10).family},
 {...STUDY_CARDS[0][7],family:learningFor(0,7).family},
 {term:'half negen',meanings:{nl:'08.30 uur of 20.30 uur',ru:'половина девятого (8:30 или 20:30)',uk:'пів на дев’яту (8:30 або 20:30)',en:'half past eight (8:30 or 20:30)'},example:'De afspraak begint om half negen.',family:learningFor(0,17).family}
];
function studyFromTest(h,j){
 const c=STUDY_CARDS[h.level]?.[j];if(!c)return null;
 return {...c,topic:'',family:learningFor(h.level,j).family,source:{kind:'test',level:h.level,variant:h.variant,item:j,attempt:h.attempt}};
}
function studyFromDemo(i){
 const c=DEMO_STUDY_CARDS[i];return c?{...c,topic:'',source:{kind:'demo',index:i}}:null;
}
function studyTopicName(e){return e.topic||(e.family&&TOPIC_FAMILIES[e.family]?familyName(e.family):'')}
function studySourceName(e){
 if(e.source.kind==='manual')return tr('studySourceManual');
 if(e.source.kind==='demo')return tr('studySourceDemo');
 if(e.source.kind==='video')return tr('videoSource');
 const s=e.source;return tr('studySourceTest')+' · '+L[s.level]+' · '+tr('formLabel')+' '+(s.variant+1)+' · '+tr('questionPosition').replace(/\s+$/,'')+' '+(s.item+1)+'/20';
}
function studyTopicKey(e){
 const topic=studyNormalize(e.topic);
 if(topic){
  const family=Object.keys(TOPIC_FAMILIES).find(k=>TOPIC_FAMILIES[k].some(label=>studyNormalize(label)===topic));
  return family?'family:'+family:'custom:'+topic;
 }
 return e.family&&Object.hasOwn(TOPIC_FAMILIES,e.family)?'family:'+e.family:'none';
}
function studyTopicGroups(entries=vocabulary.entries){
 const groups=new Map();
 for(const entry of entries){
  const key=studyTopicKey(entry);
  if(!groups.has(key))groups.set(key,{key,label:key==='none'?tr('studyNoTopic'):key.startsWith('family:')?familyName(key.slice(7)):entry.topic.trim(),entries:[]});
  groups.get(key).entries.push(entry);
 }
 return [...groups.values()].sort((a,b)=>a.key==='none'?1:b.key==='none'?-1:a.label.localeCompare(b.label,lang));
}
function studyScopeEntries(topic=studyPracticeTopic){
 return topic==='all'?vocabulary.entries:topic==='due'?studyDueEntries():topic==='selection'?vocabulary.entries.filter(e=>studyPracticeIds.includes(e.id)):vocabulary.entries.filter(e=>studyTopicKey(e)===topic);
}
function studyCounts(entries=vocabulary.entries){
 const count={total:entries.length,new:0,learning:0,known:0};
 for(const e of entries)count[studyCleanProgress(e.progress).status]++;
 return count;
}
function studyStatsMarkup(){
 const counts=studyCounts();
 return '<div class="vocab-stats">'+[['total','studyTotalWords'],['new','studyStatusNew'],['learning','studyStatusLearning'],['known','studyStatusKnown']].map(([key,label])=>'<div class="vocab-stat vocab-stat-'+key+'"><strong>'+counts[key]+'</strong><span>'+esc(tr(label))+'</span></div>').join('')+'</div><p class="hint">'+esc(tr('studyStatusHint'))+'</p>';
}
function studyContextMarkup(entry,includeManual=true){
 const topic=studyTopicName(entry),origin=['test','demo','video'].includes(entry.source.kind);
 if(!topic&&!origin&&!includeManual)return '';
 return '<div class="vocab-meta">'+(topic?'<span class="tag">'+esc(tr('studyTopicLabel'))+': '+esc(topic)+'</span>':'')+((origin||includeManual)?'<small class="vocab-origin'+(origin?' from-report':'')+'">'+esc(studySourceName(entry))+'</small>':'')+'</div>';
}
function studyExampleMarkup(entry){
 return entry.example?'<div class="vocab-context"><small>'+esc(tr('exampleLabel'))+'</small><p class="vocab-example" lang="nl">'+esc(entry.example)+'</p></div>':'';
}
function studyEscapeCSV(value){
 let text=String(value??'');
 // Protect Windows and spreadsheet clients from formula execution in user-entered cells.
 if(/^\s*[=+\-@]/.test(text)||/^[\t\r\n]/.test(text))text="'"+text;
 return '"'+text.replace(/"/g,'""')+'"';
}
function studyCSV(entries=vocabulary.entries){
 const languages=['ru','uk','en','nl'];
 const header=[tr('studyExportWord'),...languages.map(l=>tr('studyExportMeaning')+' ('+l.toUpperCase()+')'),tr('studyExportExample'),tr('studyTopicLabel'),tr('studyExportStatus')];
 const rows=entries.map(e=>[e.term,...languages.map(l=>e.meanings[l]||''),e.example,studyTopicName(e)||tr('studyNoTopic'),studyStatusName(e)]);
 return '\uFEFF'+[header,...rows].map(row=>row.map(studyEscapeCSV).join(',')).join('\r\n')+'\r\n';
}
function downloadStudyCSV(){
 if(!vocabulary.entries.length)return;
 let url=null,link=null;
 try{
  url=URL.createObjectURL(new Blob([studyCSV()],{type:'text/csv;charset=utf-8'}));
  link=document.createElement('a');link.href=url;link.download='nederlandse-les-woordenlijst.csv';link.hidden=true;
  document.body.appendChild(link);link.click();
 }catch{notify(tr('studyExportError'))}
 finally{link?.remove();if(url)setTimeout(()=>URL.revokeObjectURL(url),2000)}
}
function studyStorageNote(){
 if(vocabulary.status==='ok')return '';
 return '<p class="notice warn" role="status">'+esc(tr(vocabulary.status==='corrupt'?'studyCorrupt':'studyStorageWarning'))+'</p>';
}
function studyMeaningMarkup(entry){
 const m=studyMeaning(entry,lang);
 return '<span lang="'+esc(m.language)+'">'+esc(m.text)+'</span>'+(m.language!==lang?' <small class="tag">'+esc(StudyLanguages[m.language])+'</small>':'');
}
function studyReportSameTerm(a,b){
 const canonical=t=>{const key=studyNormalize(t);return Object.hasOwn(STUDY_CARD_TERM_ALIASES,key)?STUDY_CARD_TERM_ALIASES[key]:key};
 const term=canonical(a),saved=canonical(b);
 if(saved===term)return true;
 // A manually saved noun may omit its article. Keep distinct explicit articles separate.
 const bare=t=>t.replace(/^(de|het|een)\s+/,'');
 return bare(saved)===bare(term)&&(bare(saved)===saved||bare(term)===term);
}
function studyReportMatch(card){return vocabulary.entries.find(entry=>studyReportSameTerm(card.term,entry.term))}
function studyReportSaved(card){return !!studyReportMatch(card)&&vocabulary.status!=='unavailable'}
function studySuggestion(card,key){
 if(!card||!vocabulary)return '';
 const saved=studyReportSaved(card);
 return '<div class="study-suggestion no-print"><div><small>'+esc(tr('studyRelated'))+'</small><b lang="nl">'+esc(card.term)+'</b><p>'+studyMeaningMarkup(card)+'</p></div><button type="button" class="study-add '+(saved?'study-add-saved':'primary')+'" data-study-card="'+esc(key)+'" '+(saved?'disabled':'')+'>'+esc((saved?'✓ ':'+ ')+tr(saved?'studyAlreadySaved':'studyAdd'))+'</button></div>';
}
function studyCardForKey(key){
 if(/^demo-[0-3]$/.test(key)&&view==='demo')return studyFromDemo(Number(key.slice(-1)));
 if(view!=='result'||!/^([0-3])-([0-2])-([0-9]|1[0-9])-([12])$/.test(key))return null;
 const [level,variant,j,attempt]=key.split('-').map(Number);
 const h=state?.history?.find(x=>x.level===level&&x.variant===variant&&x.attempt===attempt);
 if(!h||h.answers[j]===null||h.answers[j]===undefined||h.answers[j]===bank(level,variant)[j].k)return null;
 return studyFromTest(h,j);
}
// The list mirrors the actual error review, with repeated units collapsed across attempts.
function studyReportCandidates(hist=state?.history||[]){
 const rows=[];
 for(const h of hist)bank(h.level,h.variant).forEach((q,j)=>{
  const a=h.answers[j];if(a===null||a===undefined||a===q.k)return;
  const card=studyFromTest(h,j);if(!card||rows.some(r=>studyReportSameTerm(r.card.term,card.term)))return;
  rows.push({key:reportKey(h.level,h.variant,j)+'-'+h.attempt,card});
 });
 return rows;
}
function studyBatchRows(hist){
 if(studyBatchState!==state){studyBatchState=state;studyBatchSelected.clear()}
 const rows=studyReportCandidates(hist);
 const keys=new Set(rows.filter(r=>!studyReportSaved(r.card)).map(r=>r.key));
 for(const k of studyBatchSelected)if(!keys.has(k))studyBatchSelected.delete(k);
 return rows;
}
function studyBatchInner(hist){
 const rows=studyBatchRows(hist);
 if(!rows.length)return '<p class="hint">'+esc(tr('studyBatchEmpty'))+'</p>'+button(tr('studyOpenDictionary'),'studyDictionary','secondary');
 const unsaved=rows.filter(r=>!studyReportSaved(r.card)),selected=studyBatchSelected.size;
 return '<p class="hint">'+esc(tr('studyBatchHint'))+'</p><div class="study-batch-list" role="group" aria-label="'+esc(tr('studyBatchTitle'))+'">'+rows.map(({key,card})=>{
  const saved=studyReportSaved(card),topic=studyTopicName(card);
  return '<label class="study-batch-row'+(saved?' is-saved':'')+'"><input type="checkbox" data-study-batch-key="'+esc(key)+'" '+(saved||studyBatchSelected.has(key)?'checked ':'')+(saved?'disabled':'')+'><span class="study-batch-copy"><strong lang="nl">'+esc(card.term)+'</strong><span>'+studyMeaningMarkup(card)+'</span>'+(topic?'<small>'+esc(topic)+'</small>':'')+'</span>'+(saved?'<span class="tag study-batch-saved">✓ '+esc(tr('studyAlreadySaved'))+'</span>':'')+'</label>';
 }).join('')+'</div><p class="hint" id="study-batch-count" aria-live="polite">'+esc(unsaved.length?tr('studyBatchSelected')+': '+selected+'/'+unsaved.length:tr('studyBatchReady'))+'</p><div class="study-batch-actions">'+
 (unsaved.length?'<button type="button" data-study-batch-action="selected" class="secondary" '+(selected?'':'disabled')+'>'+esc(tr('studyBatchAddSelected'))+'</button><button type="button" data-study-batch-action="all" class="secondary">'+esc(tr('studyBatchAddAll'))+'</button><button type="button" data-study-batch-action="practice" class="primary" '+(selected?'':'disabled')+'>'+esc(tr('studyBatchAddPractice'))+'</button>':'<button type="button" data-study-batch-action="practice" class="primary">'+esc(tr('studyToastPractice'))+'</button>')+'</div>';
}
// A single early call to action; the batch block farther down still permits individual selection.
function studyNextStepInner(hist){
 const rows=studyReportCandidates(hist);
 if(!rows.length)return '';
 const remaining=rows.filter(r=>!studyReportSaved(r.card)).length;
 return '<p>'+esc(tr(remaining?'studyNextStepPrompt':'studyBatchReady'))+'</p><div class="study-next-actions">'+
 '<button type="button" class="primary" data-study-batch-action="'+(remaining?'all':'practice-all')+'">'+esc(remaining?tr('studyNextStepAdd')+' ('+remaining+')':tr('studyToastPractice'))+'</button>'+button(tr('studyDictionary'),'studyDictionary','secondary')+'</div>';
}
function studyNextStep(hist){
 const inner=studyNextStepInner(hist);
 return inner?'<section class="study-next-step no-print" id="study-next-step">'+inner+'</section>':'';
}
function studyBatchSection(hist){
 return '<section class="panel stack study-batch no-print"><h2>'+esc(tr('studyBatchTitle'))+'</h2><div class="stack" id="study-batch">'+studyBatchInner(hist)+'</div></section>';
}
function changeStudyBatchSelection(key,checked){
 if(view!=='result')return;
 const rows=studyBatchRows(),row=rows.find(r=>r.key===key);
 if(!row||studyReportSaved(row.card))return;
 if(checked)studyBatchSelected.add(key);else studyBatchSelected.delete(key);
 const count=document.getElementById('study-batch-count');
 if(count)count.textContent=tr('studyBatchSelected')+': '+studyBatchSelected.size+'/'+rows.filter(r=>!studyReportSaved(r.card)).length;
 document.querySelectorAll('[data-study-batch-action="selected"],[data-study-batch-action="practice"]').forEach(b=>b.disabled=!studyBatchSelected.size);
}
function refreshReportStudy(){
 document.querySelectorAll('[data-study-card]').forEach(b=>{
  const c=studyCardForKey(b.dataset.studyCard);if(!c)return;
  const saved=studyReportSaved(c);b.disabled=saved;b.classList.toggle('primary',!saved);b.classList.toggle('study-add-saved',saved);b.textContent=(saved?'✓ ':'+ ')+tr(saved?'studyAlreadySaved':'studyAdd');
 });
 if(view==='result'){
  const batch=document.getElementById('study-batch');if(batch)batch.innerHTML=studyBatchInner(state.history);
  const next=document.getElementById('study-next-step');if(next){
   const focused=next.contains?.(document.activeElement);
   next.innerHTML=studyNextStepInner(state.history);
   if(focused)next.querySelector?.('button')?.focus();
  }
 }
}
function saveReportCards(cards){
 const entries=[],newEntries=[];let added=0;
 for(const card of cards){
  let entry=studyReportMatch(card);
  if(!entry){
   entry=studyCleanEntry({...card,id:crypto.randomUUID(),progress:studyDefaultProgress()});
   if(!entry)continue;
   vocabulary.entries.unshift(entry);newEntries.push(entry);added++;
  }
  if(!entries.some(e=>e.id===entry.id))entries.push(entry);
 }
 const saved=entries.length>0&&(!added&&vocabulary.status==='ok'||vocabulary.persist());
 if(saved&&typeof NLStudyAnalytics!=='undefined')newEntries.forEach(e=>NLStudyAnalytics.word(e));
 refreshReportStudy();
 return {ids:entries.map(e=>e.id),saved,added};
}
function notifyStudySaved(added=0,ids=[],bulk=false){
 const el=document.getElementById('toast');
 if(!el)return;
 studyToastIds=[...ids];
 clearTimeout(toastTimer);
 el.innerHTML='<div class="study-toast-content"><span>'+esc(added?tr('studySaved')+(bulk?': '+added:''):tr('studyAlreadySaved'))+'</span><div class="study-toast-actions"><button type="button" class="study-toast-action" data-toast-study="practice">'+esc(tr('studyToastPractice'))+'</button><button type="button" class="study-toast-action" data-toast-study="dictionary">'+esc(tr('studyToastDictionary'))+'</button></div></div>';
 el.hidden=false;
 const hide=()=>{if(el.contains?.(document.activeElement)){toastTimer=setTimeout(hide,2000);return}el.hidden=true;};
 toastTimer=setTimeout(hide,8000);
}
function dismissStudyToast(){
 const el=document.getElementById('toast');
 if(el?.querySelector?.('.study-toast-content')){clearTimeout(toastTimer);el.hidden=true;}
}
function saveStudyCard(key){
 const card=studyCardForKey(key);if(!card)return;
 const r=saveReportCards([card]);
 if(r.saved)notifyStudySaved(r.added,r.ids);else notify(tr('studyStorageWarning'));
}
function saveStudyBatch(action){
 if(view!=='result'||!['selected','all','practice','practice-all'].includes(action))return;
 const rows=studyBatchRows();
 const unsaved=rows.filter(r=>!studyReportSaved(r.card));
 const chosen=action==='all'||action==='practice-all'?rows:action==='practice'&&!unsaved.length?rows:unsaved.filter(r=>studyBatchSelected.has(r.key));
 if(!chosen.length)return;
 const r=saveReportCards(chosen.map(row=>row.card));
 if(!r.saved){notify(tr('studyStorageWarning'));return;}
 if(action==='practice'||action==='practice-all'){
  openStudySelection(r.ids);
  // A direct start already fulfils the practice action; do not offer to restart the round.
  if(r.added)notify(tr('studySaved')+': '+r.added);
 }else notifyStudySaved(r.added,r.ids,true);
}
function showDictionary(){
 if(!vocabularyReady()){loadTool(loadVocabulary(),()=>showDictionary());return;}
 if(!['dictionary','practice'].includes(view)){studyReturn=['result','demo','videos'].includes(view)?view:'home';studyDraft=null;studyQuery='';studySourceFilter='all';}
 accountTime();changeView('dictionary');syncLocaleUrl();
}
function leaveDictionary(){
 studyDraft=null;studyRound=null;
 const target=studyReturn==='result'&&state?.screen==='result'?'result':studyReturn==='demo'?'demo':studyReturn==='videos'?'videos':'home';
 changeView(target);syncLocaleUrl();
}
function showStudyPractice(topic='all'){
 if(!vocabularyReady()){loadTool(loadVocabulary(),()=>showStudyPractice(topic));return;}
 if(!['dictionary','practice'].includes(view)){studyReturn=['result','demo','videos'].includes(view)?view:'home';studyQuery='';studySourceFilter='all';}
 if(topic!=='selection')studyPracticeIds=[];
 studyRound=null;studyDraft=null;studyPracticeMode='flashcards';studyPracticeTopic=topic==='all'||topic==='due'||topic==='selection'||studyScopeEntries(topic).length?topic:'all';
 changeView('practice');syncLocaleUrl();
}
function startStudyDuePractice(){
 if(view!=='dictionary')return;
 if(!studyDueEntries().length){render(false);return;}
 showStudyPractice('due');
 beginStudyRound('nl-meaning','due','flashcards');
}
function openStudySelection(ids){
 if(!vocabularyReady()){loadTool(loadVocabulary(),()=>openStudySelection(ids));return;}
 studyPracticeIds=[...new Set(ids)];
 showStudyPractice('selection');
 if(studyScopeEntries('selection').length)beginStudyRound('nl-meaning','selection','flashcards');
}
function changeStudyPracticeTopic(topic){if(topic!=='all'&&topic!=='due'&&!studyScopeEntries(topic).length)return;studyPracticeTopic=topic;render(false);document.getElementById('study-practice-topic')?.focus()}
const STUDY_MODES={flashcards:['studyFlashcards','studyFlashcardsDesc'],choices:['studyChoices','studyChoicesDesc'],typing:['studyTyping','studyTypingDesc']};
function changeStudyMode(mode){if(studyRound||!Object.hasOwn(STUDY_MODES,mode))return;studyPracticeMode=mode;render(false);document.querySelector('[data-study-mode="'+mode+'"]')?.focus()}
function backFromPractice(){studyRound=null;changeView('dictionary');syncLocaleUrl()}
function beginStudyEdit(id=null){
 const entry=vocabulary.entries.find(e=>e.id===id),m=entry?studyMeaning(entry,lang):{language:lang,text:''};
 studyDraft={id:entry?.id??null,term:entry?.term??'',meaning:m.text,meaningLang:m.language,example:entry?.example??'',topic:entry?studyTopicName(entry):'',initialTopic:entry?studyTopicName(entry):'',meaningDrafts:{...(entry?.meanings??{})}};
 render(false);document.getElementById('study-term')?.focus();document.getElementById('study-form')?.scrollIntoView?.({block:'nearest'});
}
function readStudyDraft(form){
 if(!studyDraft||!form?.elements)return;
 const get=name=>form.elements.namedItem(name)?.value??'';
 Object.assign(studyDraft,{term:get('term'),meaning:get('meaning'),meaningLang:get('meaningLang'),example:get('example'),topic:get('topic')});
 studyDraft.meaningDrafts[studyDraft.meaningLang]=studyDraft.meaning;
}
function changeStudyMeaningLanguage(select){
 if(!studyDraft||!StudyLanguages[select.value])return;
 const field=select.form.elements.namedItem('meaning');
 studyDraft.meaningDrafts[studyDraft.meaningLang]=field.value;
 studyDraft.meaningLang=select.value;
 field.value=studyDraft.meaningDrafts[select.value]??'';
 readStudyDraft(select.form);
}
function submitStudyDraft(){
 if(!studyDraft)return;
 const d=studyDraft,term=d.term.trim(),meaning=d.meaning.trim(),ml=d.meaningLang;
 if(!term||!meaning||!StudyLanguages[ml]){notify(tr('studyRequired'));return}
 const original=vocabulary.entries.find(e=>e.id===d.id);
 const sameTerm=!original||studyNormalize(original.term)===studyNormalize(term);
 const meanings=sameTerm?Object.fromEntries(Object.entries(d.meaningDrafts).filter(([l,t])=>StudyLanguages[l]&&t.trim())):{};
 meanings[ml]=meaning;
 const preserveFamily=!!original?.family&&d.topic===d.initialTopic&&!original.topic;
 const card={term,meanings,example:d.example.trim(),topic:preserveFamily?'':d.topic.trim(),family:preserveFamily?original.family:null,source:original?.source??{kind:'manual'}};
 const r=original?vocabulary.update(original.id,card):vocabulary.add(card);
 if(!r)return;
 if(r.duplicate){notify(tr('studyDuplicate'));return}
 studyDraft=null;studyQuery='';render(false);notify(tr(r.saved?'studySaved':'studyStorageWarning'));
}
function removeStudyEntry(id){
 if(!vocabulary.entries.some(e=>e.id===id)||!confirm(tr('studyDeleteConfirm')))return;
 const r=vocabulary.remove(id);if(studyDraft?.id===id)studyDraft=null;render(false);notify(tr(r?.saved?'studyRemoved':'studyStorageWarning'));
}
function studyEntryMarkup(e){
 const status=studyCleanProgress(e.progress).status;
 return '<article class="vocab-entry"><div class="vocab-entry-main"><div class="vocab-entry-heading"><h3 lang="nl">'+esc(e.term)+'</h3><span class="vocab-status status-'+status+'">'+esc(studyStatusName(e))+'</span></div><p class="vocab-meaning">'+studyMeaningMarkup(e)+'</p>'+studyExampleMarkup(e)+studyContextMarkup(e)+studyDueCardMarkup(e)+'</div><div class="vocab-entry-actions"><button type="button" data-study-edit="'+esc(e.id)+'" class="ghost">'+esc(tr('studyEdit'))+'</button><button type="button" data-study-delete="'+esc(e.id)+'" class="ghost vocab-delete">'+esc(tr('studyDelete'))+'</button></div></article>';
}
function studyEntriesMarkup(){
 const q=studyNormalize(studyQuery),entries=vocabulary.entries.filter(e=>(studySourceFilter==='all'||e.source.kind===studySourceFilter)&&(!q||[e.term,...Object.values(e.meanings),e.example,studyTopicName(e),studyStatusName(e)].some(t=>studyNormalize(t).includes(q))));
 if(!entries.length)return '<p class="hint">'+esc(tr('studyNoMatches'))+'</p>';
 return studyTopicGroups(entries).map(g=>'<section class="vocab-topic-group"><div class="vocab-topic-heading"><h3>'+esc(g.label)+' <small>('+g.entries.length+')</small></h3><button type="button" data-study-topic="'+esc(g.key)+'" class="secondary">'+esc(tr('studyPracticeTopic'))+'</button></div><div class="vocab-list">'+g.entries.map(studyEntryMarkup).join('')+'</div></section>').join('');
}
function studyFormMarkup(){
 if(!studyDraft)return '';
 const d=studyDraft;
 const field=(k,label,attrs='')=>'<label class="vocab-field">'+esc(tr(label))+'<input '+attrs+' name="'+k+'" value="'+esc(d[k])+'"></label>';
 return '<form id="study-form" class="vocab-form stack"><h2>'+esc(tr(d.id?'studyEdit':'studyManual'))+'</h2>'+field('term','studyTerm','id="study-term" lang="nl" required')+'<div id="smart-results" class="actions" aria-live="polite"></div><div class="vocab-form-grid"><label class="vocab-field">'+esc(tr('studyMeaningLang'))+'<select name="meaningLang">'+Object.entries(StudyLanguages).map(([l,name])=>'<option value="'+l+'" '+(d.meaningLang===l?'selected':'')+'>'+esc(name)+'</option>').join('')+'</select></label>'+field('meaning','studyMeaning','required')+'</div>'+field('example','studyExample','lang="nl"')+field('topic','studyTopic')+'<div class="actions"><button type="submit" class="primary">'+esc(tr('studySave'))+'</button>'+button(tr('studyCancel'),'studyCancel','ghost')+'</div></form>';
}
function studySourceFilterMarkup(){
 return '<label class="vocab-field">'+esc(tr('studySourceLabel'))+'<select id="study-source-filter">'+[['all','studySourceAll'],['test','studySourceTest'],['manual','studySourceManual'],['demo','studySourceDemo'],['video','videoSource']].map(([value,label])=>'<option value="'+value+'" '+(studySourceFilter===value?'selected':'')+'>'+esc(tr(label))+'</option>').join('')+'</select></label>';
}
function studyDuePanel(n=studyDueEntries().length){
 if(!vocabulary.entries.length)return '';
 return '<section class="study-due-panel '+(n?'has-due':'is-complete')+'" aria-labelledby="study-due-heading"><div class="study-due-copy"><h2 id="study-due-heading">'+esc(tr('studyDueTitle'))+': <strong id="study-due-count">'+n+'</strong></h2>'+(n?'<p class="hint">'+esc(tr('studyDueHint'))+'</p>':studyDueEmptyMarkup())+'</div>'+(n?button(tr('studyDueStart'),'studyDuePractice','primary'):'')+'</section>';
}
function studyRefreshDay(){
 if(document.hidden||studyDraft||studyRound||!['dictionary','practice'].includes(view))return;
 if(studyRenderedDay!==studyReviewDay(Date.now()))render(false);
}
function dictionaryPage(){
 studyRenderedDay=studyReviewDay(Date.now());
 const n=vocabulary.entries.length,due=studyDueEntries().length;
 return '<div class="stack study-shell"><nav class="study-top-actions">'+button('← '+tr(studyReturn==='home'?'studyBackHome':studyReturn==='videos'?'videoBack':'studyBackReport'),'studyBack','ghost')+'</nav><section class="panel stack study-dictionary-head"><h1>'+esc(tr('studyDictionary'))+'</h1><p class="hint">'+esc(tr('studyLocal'))+'</p>'+studyStorageNote()+studyDuePanel(due)+studyStatsMarkup()+'<div class="actions">'+(!n?button(tr('studyManual'),'studyManual','primary'):'')+button(tr('studyOpenPractice'),'studyPractice','secondary')+(n?button(tr('studyManual'),'studyManual','secondary'):'')+button(tr('studyExport'),'studyExport','ghost',n?'':'disabled')+'</div></section>'+ (studyDraft?'<section class="panel">'+studyFormMarkup()+'</section>':'')+(n?'<section class="panel stack"><div class="section-head"><h2>'+esc(tr('studyEntries'))+' · '+n+'</h2></div><div class="study-dictionary-filters"><label class="vocab-field">'+esc(tr('studySearch'))+'<input type="search" id="study-search" value="'+esc(studyQuery)+'"></label>'+studySourceFilterMarkup()+'</div><div class="vocab-list" id="study-entries">'+studyEntriesMarkup()+'</div></section>':'<section class="panel stack study-empty"><h2>'+esc(tr('studyEmptyTitle'))+'</h2><p>'+esc(tr('studyEmpty'))+'</p>'+(state?.screen==='result'?button(tr('studyBackReport'),'studyOpenResult'):button(tr('studyBackHome'),'studyBack'))+'</section>')+'</div>';
}
function studyShuffle(items){
 const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
 return copy;
}
function studyRoundIds(entries,includeAllKnown=false){
 const groups={new:[],learning:[],known:[]};
 for(const e of studyShuffle(entries))groups[studyCleanProgress(e.progress).status].push(e);
 groups.learning.sort((a,b)=>a.progress.streak-b.progress.streak||a.progress.lastPractised-b.progress.lastPractised);
 groups.known.sort((a,b)=>a.progress.lastPractised-b.progress.lastPractised);
 // When other cards need attention, review a rotating quarter of known words (at least one).
 const knownCount=!includeAllKnown&&(groups.new.length||groups.learning.length)?Math.max(1,Math.ceil(groups.known.length/4)):groups.known.length;
 return [...groups.new,...groups.learning,...groups.known.slice(0,knownCount)].map(e=>e.id);
}
// Choices use only existing translations in the prompt's exact language.
// Exclude variants of the same word and overlapping listed senses in both directions.
const studyBareTerm=term=>studyNormalize(term).replace(/^(de|het|een)\s+/,'');
function studySenseSet(text){
 return new Set(String(text??'').split(/[,;\/|\n]+/).map(x=>studyNormalize(x.replace(/\([^)]*\)/g,'')).replace(/^to\s+/,'').replace(/[.!?]+$/,'').trim()).filter(Boolean));
}
function studySenseOverlap(a,b){return [...a].some(x=>[...b].some(y=>x===y||(x.length>=3&&y.startsWith(x+' '))||(y.length>=3&&x.startsWith(y+' '))))}
function studyRelatedTerm(a,b){return a===b||a.startsWith(b+' ')||b.startsWith(a+' ')}
function studyChoiceShape(term){
 const t=studyNormalize(term);
 if(/^(de|het|een)\s+\S+$/.test(t))return 'noun';
 if(/\s/.test(t))return 'phrase';
 if(t.endsWith('en'))return 'verb';
 return 'word';
}
function studyChoiceOptions(entry,direction,language,personal,base){
 const forward=direction==='nl-meaning',answer=forward?entry.meanings[language]:entry.term;
 if(!answer)return [];
 const term=studyBareTerm(entry.term),sense=studySenseSet(entry.meanings[language]),allSenses=new Map();
 // Combine known senses from all matching headwords, including saved translations.
 for(const item of [...personal,...base]){
  if(!item?.term||!item.meanings?.[language])continue;
  const key=studyBareTerm(item.term),set=allSenses.get(key)||new Set();
  for(const x of studySenseSet(item.meanings[language]))set.add(x);
  allSenses.set(key,set);
  if(studyRelatedTerm(key,term))for(const x of set)sense.add(x);
 }
 const shape=studyChoiceShape(entry.term),topic=entry.topic?studyNormalize(entry.topic):'';
 const chosen=[{text:answer,correct:true}],usedTerms=new Set([term]),usedText=new Set([studyNormalize(answer)]),usedSenses=new Set(sense);
 const pool=items=>studyShuffle(items).filter(c=>c&&c.meanings?.[language]&&!studyRelatedTerm(studyBareTerm(c.term),term)).sort((a,b)=>{
  const score=c=>(studyChoiceShape(c.term)===shape?2:0)+(topic&&studyNormalize(c.topic)===topic?1:0);
  return score(b)-score(a);
 });
 for(const candidate of [...pool(personal),...pool(base)]){
  if(chosen.length>=4)break;
  const key=studyBareTerm(candidate.term),text=forward?candidate.meanings[language]:candidate.term,norm=studyNormalize(text),senses=allSenses.get(key)||studySenseSet(candidate.meanings[language]);
  if(!norm||usedTerms.has(key)||usedText.has(norm)||studySenseOverlap(usedSenses,senses))continue;
  // Do not show the answer itself as a distractor, or expose another saved sense of this word.
  usedTerms.add(key);usedText.add(norm);for(const x of senses)usedSenses.add(x);
  chosen.push({text,correct:false});
 }
 return studyShuffle(chosen);
}
function studyCurrentCard(r){
 if(r.card)return r.card;
 const entry=vocabulary.entries.find(e=>e.id===r.ids[r.index]);if(!entry)return null;
 const m=studyMeaning(entry,lang),forward=r.direction==='nl-meaning';
 const card={entry,forward,meaningLang:m.language,question:forward?entry.term:m.text,qLang:forward?'nl':m.language,answer:forward?m.text:entry.term,aLang:forward?m.language:'nl',mode:r.mode,options:[]};
 if(r.mode==='choices'){
  card.options=studyChoiceOptions(entry,r.direction,m.language,vocabulary.entries,typeof smartWords==='undefined'?[]:smartWords);
  if(card.options.length<2)card.mode='flashcards';
 }
 r.card=card;return card;
}
function beginStudyRound(direction,topic=studyPracticeTopic,mode=studyPracticeMode){
 if(!['nl-meaning','meaning-nl'].includes(direction)||!Object.hasOwn(STUDY_MODES,mode))return;
 const entries=studyScopeEntries(topic);if(!entries.length)return;
 studyPracticeTopic=topic;studyPracticeMode=mode;
 const ids=studyRoundIds(entries,topic==='selection'||topic==='due');
 if(typeof NLStudyAnalytics!=='undefined')NLStudyAnalytics.send('practice_start');
 studyRound={direction,topic,mode,ids,index:0,card:null,revealed:false,typed:'',unknown:false,choiceIndex:null,automatic:null,outcomes:[],repeated:[],recorded:false};render(true);
 if(mode==='typing')document.getElementById('study-answer')?.focus();
}
function recordStudyOutcome(r,outcome){
 if(r.recorded)return;
 const result=vocabulary.record(r.ids[r.index],outcome);
 r.recorded=true;
 if(result?.saved&&typeof NLStudyAnalytics!=='undefined'&&result.entry.source.kind!=='demo')NLStudyAnalytics.send('practice_'+outcome,result.entry.term);
 if(result&&!result.saved)notify(tr('studyStorageWarning'));
}
function showStudyReveal(r){
 r.revealed=true;render(false);document.getElementById('study-model')?.focus();
}
function revealFlashcard(){
 const r=studyRound;if(!r||r.revealed||r.index>=r.ids.length||studyCurrentCard(r)?.mode!=='flashcards')return;
 showStudyReveal(r);
}
function revealStudyAnswer(typed='',unknown=false){
 const r=studyRound;if(!r||r.revealed||r.index>=r.ids.length)return;
 const mode=studyCurrentCard(r)?.mode;
 if(mode==='choices'&&!unknown)return;
 if(mode==='flashcards'&&!unknown)return;
 r.typed=mode==='typing'?typed:'';
 r.unknown=unknown||(mode==='typing'&&!String(typed).trim());
 if(r.unknown){r.automatic='difficult';recordStudyOutcome(r,'difficult')}
 showStudyReveal(r);
}
function selectStudyChoice(index){
 const r=studyRound;if(!r||r.revealed||r.index>=r.ids.length)return;
 const card=studyCurrentCard(r);if(card?.mode!=='choices'||!Number.isInteger(index)||!card.options[index])return;
 r.choiceIndex=index;r.automatic=card.options[index].correct?'confident':'difficult';
 recordStudyOutcome(r,r.automatic);showStudyReveal(r);
}
function nextStudyCard(outcome){
 const r=studyRound;
 if(!r||!r.revealed||r.index>=r.ids.length)return;
 if(r.automatic)outcome=r.automatic;
 if(!['confident','difficult'].includes(outcome))return;
 recordStudyOutcome(r,outcome);
 // One spaced retry, then carry the learning priority into later rounds.
 const id=r.ids[r.index];
 if(outcome==='difficult'&&!r.repeated.includes(id)&&r.index+1<r.ids.length){
  r.repeated.push(id);r.ids.splice(Math.min(r.ids.length,r.index+4),0,id);
 }
 r.outcomes.push(outcome);r.index++;r.card=null;r.revealed=false;r.typed='';r.unknown=false;r.choiceIndex=null;r.automatic=null;r.recorded=false;
 if(r.index>=r.ids.length&&typeof NLStudyAnalytics!=='undefined')NLStudyAnalytics.send('practice_complete');
 render(true);if(r.mode==='typing')document.getElementById('study-answer')?.focus();
}
function repeatStudyRound(){
 const r=studyRound;
 if(r?.direction&&studyScopeEntries(r.topic).length)beginStudyRound(r.direction,r.topic,r.mode);else showStudyPractice(r?.topic||'all');
}
function studyRoundSummary(r){
 const confident=r.outcomes.filter(x=>x==='confident').length;
 const difficult=r.outcomes.filter(x=>x==='difficult').length;
 const dueDone=r.topic==='due'&&!studyDueEntries().length;
 return '<h2>'+esc(tr('studyDone'))+'</h2><div class="study-round-stats">'+[[r.repeated.length?'studyRoundAttempts':'studyRoundTotal',r.outcomes.length,'total'],['studyRoundKnown',confident,'confident'],['studyRoundLearning',difficult,'difficult']].map(([label,n,kind])=>'<div class="study-round-stat stat-'+kind+'"><strong>'+n+'</strong><span>'+esc(tr(label))+'</span></div>').join('')+'</div>'+(dueDone?studyDueEmptyMarkup():'')+'<div class="actions study-round-actions">'+(dueDone?button(tr('studyRegularPractice'),'studyPractice','secondary'):button(tr('studyAgain'),'studyRepeat','primary'))+button(tr('studyBackDictionary'),'studyBackDictionary',dueDone?'primary':'')+'</div>';
}
function studyChoiceMarkup(card,r){
 return '<div class="study-choices" role="group" aria-label="'+esc(tr('studyChoices'))+'">'+card.options.map((o,i)=>{
  const result=r.revealed?(o.correct?' choice-correct':i===r.choiceIndex?' choice-incorrect':''):'';
  return '<button type="button" class="study-choice'+result+'" data-study-choice="'+i+'" lang="'+esc(card.aLang)+'" '+(r.revealed?'disabled':'')+'><span class="choice-marker" aria-hidden="true">'+(r.revealed&&o.correct?'✓':r.revealed&&i===r.choiceIndex?'×':String.fromCharCode(65+i))+'</span><span>'+esc(o.text)+'</span></button>';
 }).join('')+'</div>';
}
function studyPracticePage(){
 studyRenderedDay=studyReviewDay(Date.now());
 const back='<nav class="study-top-actions">'+button('← '+tr('studyBackDictionary'),'studyBackDictionary','ghost')+'</nav>';
 let body='<section class="panel stack practice-panel"><h1>'+esc(tr('studyPractice'))+'</h1>';
 const n=vocabulary.entries.length;
 if(!n)return '<div class="stack study-shell">'+back+body+'<h2>'+esc(tr('studyEmptyTitle'))+'</h2><p>'+esc(tr('studyEmpty'))+'</p>'+button(tr('studyBackDictionary'),'studyBackDictionary','primary')+'</section></div>';
 if(!studyRound){
  const groups=studyTopicGroups();
  const selection=studyScopeEntries('selection');
  if(studyPracticeTopic==='selection'&&!selection.length)return '<div class="stack study-shell">'+back+body+'<p>'+esc(tr('studyTopicEmpty'))+'</p>'+button(tr('studyBackDictionary'),'studyBackDictionary','primary')+'</section></div>';
  if(studyPracticeTopic!=='all'&&studyPracticeTopic!=='due'&&studyPracticeTopic!=='selection'&&!groups.some(g=>g.key===studyPracticeTopic))studyPracticeTopic='all';
  const options=[{key:'all',label:tr('studyAllTopics'),entries:vocabulary.entries},{key:'due',label:tr('studyDueScope'),entries:studyDueEntries()},...(selection.length?[{key:'selection',label:tr('studyBatchScope'),entries:selection}]:[]),...groups];
  const scoped=studyScopeEntries().length;
  const scopePicker='<label class="vocab-field">'+esc(tr('studyPracticeScope'))+'<select id="study-practice-topic">'+options.map(g=>'<option value="'+esc(g.key)+'" '+(g.key===studyPracticeTopic?'selected':'')+'>'+esc(g.label)+' ('+g.entries.length+')</option>').join('')+'</select></label>';
  if(studyPracticeTopic==='due'&&!scoped)return '<div class="stack study-shell">'+back+body+scopePicker+studyDueEmptyMarkup()+button(tr('studyRegularPractice'),'studyPractice','secondary')+'</section></div>';
  return '<div class="stack study-shell">'+back+body+scopePicker+'<p class="hint">'+esc(tr(studyPracticeTopic==='due'?'studyDueHint':'studySmartHint'))+'</p>'+(studyPracticeTopic==='due'?'<p class="hint">'+esc(tr('studyDueScheduleHint'))+'</p>':'')+'<h2 class="practice-setup-title">'+esc(tr('studyModes'))+'</h2><div class="practice-modes" role="group" aria-label="'+esc(tr('studyModes'))+'">'+Object.entries(STUDY_MODES).map(([mode,[title,desc]])=>'<button type="button" data-study-mode="'+mode+'" class="practice-mode" aria-pressed="'+(mode===studyPracticeMode)+'"><strong>'+esc(tr(title))+'</strong><span>'+esc(tr(desc))+'</span></button>').join('')+'</div><h2 class="practice-setup-title">'+esc(tr('studyDirections'))+'</h2>'+(scoped===1?'<p class="hint">'+esc(tr('studyOne'))+'</p>':'')+'<div class="practice-directions"><button class="primary" type="button" data-study-direction="nl-meaning">'+esc(tr('studyNlMeaning'))+'</button><button type="button" data-study-direction="meaning-nl">'+esc(tr('studyMeaningNl'))+'</button></div></section></div>';
 }
 const r=studyRound;
 if(r.topic==='selection'||r.topic==='due')body+='<p class="hint">'+esc(tr(r.topic==='due'?'studyDueTitle':'studyBatchScope'))+'</p>';
 if(r.index>=r.ids.length)return '<div class="stack study-shell">'+back+body+studyRoundSummary(r)+'</section></div>';
 const card=studyCurrentCard(r);if(!card){studyRound=null;return studyPracticePage()}
 const {entry,forward,question,qLang,answer,aLang,meaningLang,mode}=card;
 body+='<div class="practice-progress"><div class="practice-progress-label"><span>'+esc(tr(STUDY_MODES[r.mode][0]))+'</span><span>'+esc(tr('studyCard'))+' '+(r.index+1)+'/'+r.ids.length+'</span></div>'+bar(r.index+1,r.ids.length,tr('studyPractice'))+'</div>'+(r.ids.indexOf(r.ids[r.index])!==r.index?'<span class="tag">'+esc(tr('studyReviewCard'))+'</span>':'')+'<p class="hint">'+esc(tr(forward?'studyRecallMeaning':'studyRecallNL'))+'</p><div class="practice-prompt" lang="'+esc(qLang)+'">'+esc(question)+'</div>';
 if(meaningLang!==lang)body+='<span class="tag">'+esc(StudyLanguages[meaningLang])+'</span>';
 if(r.mode==='choices'&&mode==='flashcards')body+='<p class="hint">'+esc(tr('studyChoiceFallback'))+'</p>';
 if(mode==='choices')body+=studyChoiceMarkup(card,r);
 if(!r.revealed){
  if(mode==='flashcards')body+='<div class="practice-main-action">'+button(tr('studyShowAnswer'),'studyShowAnswer','primary')+'</div>';
  else if(mode==='choices')body+='<div class="practice-main-action">'+button(tr('studyReveal'),'studyReveal','ghost')+'</div>';
  else body+='<form id="study-answer-form" class="stack"><label class="vocab-field">'+esc(tr('studyAnswer'))+'<input id="study-answer" name="answer" lang="'+esc(aLang)+'" autocomplete="off" value="'+esc(r.typed)+'"></label><div class="actions"><button type="submit" class="primary">'+esc(tr('studyCheck'))+'</button>'+button(tr('studyReveal'),'studyReveal')+'</div></form>';
 }else{
  const feedback=mode==='choices'?'<p class="choice-feedback '+(r.automatic==='confident'?'correct':'incorrect')+'" role="status">'+esc(tr(r.unknown?'studyChoiceUnknown':r.automatic==='confident'?'studyChoiceCorrect':'studyChoiceIncorrect'))+'</p>':'';
  body+='<div class="practice-reveal" id="study-model" tabindex="-1">'+feedback+(r.typed?'<small>'+esc(tr('studyAnswer'))+'</small><p>'+esc(r.typed)+'</p>':'')+'<small>'+esc(tr(mode==='choices'?'studyChoiceModel':'studyModel'))+'</small><h2 lang="'+esc(aLang)+'">'+esc(answer)+'</h2>'+studyExampleMarkup(entry)+studyContextMarkup(entry,false)+(mode==='typing'&&!r.unknown?'<p class="hint">'+esc(tr('studySelfCheck'))+'</p>':'')+'</div>';
  if(r.automatic)body+='<div class="practice-main-action">'+button(tr(r.index+1===r.ids.length?'studyFinish':'next'),'studyNext','primary')+'</div>';
  else body+='<div class="study-rating">'+button(tr('studyCardKnow'),'studyConfident','primary')+button(tr('studyCardLearning'),'studyDifficult','secondary')+'</div>';
 }
 return '<div class="stack study-shell">'+back+body+'</section></div>';
}
function studySummary(sums){
 const ranked=sums.map((s,i)=>({...s,i})).filter(s=>s.total>=4).sort((a,b)=>b.correct/b.total-a.correct/a.total);
 const strong=ranked.filter(s=>s.correct/s.total>=.75).slice(0,2);
 const weak=[...ranked].reverse().filter(s=>s.correct<s.total).slice(0,1);
 const stat=s=>esc(tr('skills')[s.i])+' · '+s.correct+'/'+s.total+' ('+pct(s.correct,s.total)+'%)';
 const noWeak=sums.some(s=>s.total)&&sums.every(s=>s.correct===s.total);
 return '<section class="panel stack study-summary"><h2>'+esc(tr('studySummary'))+'</h2><div class="study-summary-grid"><div><h3>'+esc(tr('studyStrength'))+'</h3>'+(strong.length?strong.map(s=>'<p>'+stat(s)+'</p>').join(''):'<p>'+esc(tr(ranked.length?'studyNoStrong':'studyLimited'))+'</p>')+'</div><div><h3>'+esc(tr('studyWeakness'))+'</h3>'+(weak.length?'<p>'+stat(weak[0])+'</p><p class="hint">'+esc(tr('recommendSkills')[weak[0].i])+'</p>':'<p>'+esc(tr(noWeak?'studyNoWeak':'studyLimited'))+'</p>')+'</div></div><p class="hint">'+esc(tr('studyBased'))+'</p><div class="actions no-print">'+button(tr('studyPlanLink'),'studyPlanJump','primary')+button(tr('studyDictionary'),'studyDictionary')+'</div></section>';
}
function studyPlan(names,hasAnswers,assessed){
 const first=names[0],others=names.slice(1).join(' · ');
 return '<section class="panel stack study-plan" id="study-plan"><h2>'+esc(tr('studyNext'))+'</h2>'+(first?'<p><b>'+esc(tr('studyStartWith'))+':</b> '+esc(first)+'</p>':'')+'<h3>'+esc(tr('studyPlanTitle'))+'</h3>'+(!hasAnswers?'<p class="notice">'+esc(tr('studyPlanIncomplete'))+'</p>':!names.length?'<div class="study-plan-grid">'+[[tr('studyDays1'),'',tr('studyPlanNoErrors')],[tr('studyDays2'),'',tr('studyPlanGood2')],[tr('studyDays3'),'',tr('studyPlanGood3')]].map(([days,topic,desc])=>'<article><b>'+esc(days)+'</b><p>'+esc(desc)+'</p></article>').join('')+'</div>':'<div class="study-plan-grid">'+[[tr('studyDays1'),first,tr('studyPlan1')],[tr('studyDays2'),others||first,tr('studyPlan2')],[tr('studyDays3'),'',tr('studyPlan3')]].map(([days,topic,desc])=>'<article><b>'+esc(days)+'</b>'+(topic?'<span>'+esc(topic)+'</span>':'')+'<p>'+esc(desc)+'</p></article>').join('')+'</div>')+(!assessed&&hasAnswers?'<p class="hint">'+esc(tr('studyPlanIncomplete'))+'</p>':'')+(assessed?'<div class="notice"><b>'+esc(tr('studyRetake'))+'</b><p class="hint">'+esc(tr('studyRetakeNote'))+'</p></div>':'')+'<div class="actions no-print">'+button(tr('reviewAll'),'reviewAll','ghost')+button(tr('studyDictionary'),'studyDictionary','primary')+'</div></section>';
}

function smartLookup(form){
 const input=form.elements.namedItem('term'), q=input.value.trim().toLowerCase(), box=form.querySelector('#smart-results');
 if(!box)return;box.replaceChildren();if(!q)return;
 const matches=smartWords.filter(c=>c.term.toLowerCase().replace(/^(de|het|een) /,'').startsWith(q)||c.term.toLowerCase().startsWith(q)).slice(0,12);
 const exact=matches.find(c=>c.term.toLowerCase()===q||c.term.toLowerCase().replace(/^(de|het|een) /,'')===q);
 function choose(c){input.value=c.term;const ml=form.elements.namedItem('meaningLang').value;form.elements.namedItem('meaning').value=c.meanings[ml]||'';studyDraft.meaningDrafts={...c.meanings};readStudyDraft(form);box.replaceChildren();for(const example of c.examples){const b=document.createElement('button');b.type='button';b.textContent=example;b.onclick=()=>{form.elements.namedItem('example').value=example;readStudyDraft(form);};box.append(b);}}
 if(exact){choose(exact);return;}
 for(const c of matches){const b=document.createElement('button');b.type='button';b.textContent=c.term+' — '+(c.meanings[form.elements.namedItem('meaningLang').value]||'');b.onclick=()=>choose(c);box.append(b);}
}
document.addEventListener('input',e=>{if(e.target.id==='study-term'&&studyDraft&&!studyDraft.id)smartLookup(e.target.form);});

