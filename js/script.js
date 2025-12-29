/**
 * СЦЕНАРИЙ ВИЗУАЛЬНОЙ НОВЕЛЛЫ "КЛУБ ОДИНОКИХ СЕРДЕЦ"
 * Версия 2.0 - Новогоднее приключение
 */

const SCRIPT = [
    // ===== Начало: Новогодний вечер =====
    {
        label: "start",
        background: "first_scene",
        music: "main_theme",
        characters: [],
        speaker: null,
        text: "Новогодний вечер. Шесть подруг из 'Клуба одиноких сердец' собрались вместе. За окном снег, шампанское льётся, но настроение странное. Все разбрелись по городам, но вот они снова вместе — онлайн-чаты не то же самое"
    },

    {
        characters: [],
        speaker: "Вероника",
        text: "Девки, как же я соскучилась по нашим посиделкам. Помните, как в школе мы собирались в классе и трепались о всякой херне? Я тут в Сибири на раскопках была летом — нашла какую-то древнюю фигню, парень мой аж завидовал"
    },

    {
        characters: [],
        speaker: "Катя",
        text: "Ой, Вероника, ты как всегда с историями про кости! А я в Нижнем диплом дописываю, таможня зовёт. Представьте, видела Сергея Жукова на расстоянии вытянутой руки — 'Руки вверх' вживую, блин! Мой бойфренд ревновал, ха. А сквозь баб я люблю гулять — ну, в смысле, по бабушкиным тропам в лесу, адреналин"
    },

    {
        characters: [],
        speaker: "Диана",
        text: "Катя, ты как всегда в своём репертуаре. Я в Дубае недвижку оцениваю, тендеры руковожу — ВШЭ не зря закончила. А вчера такая кринж-история: мой лучший друг-гей затащил на концерт 'Три дня дождя', и мы танцевали под дождём из конфетти. Мечтаю в командировку в Дубай, без бойфренда обойдусь — свобода!"
    },

    {
        characters: [],
        speaker: "Полина",
        text: "Девчонки, вы все такие романтичные. Я в Сургуте диплом по матану пишу, подрабатываю вожатой в лагере — детишки обожают, когда я тапиоку варю. Корейцы — моя слабость, K-pop и дорамы спасают"
    },

    {
        characters: [],
        speaker: "Лиза",
        text: "Ха, Полина, ты строгая, как моя английская грамматика. Я в Лысьве с бейбиком Васей — Василисой, она уже болтает по-английски лучше меня. Жизнь — сплошной зоопарк, но весело"
    },

    {
        characters: [],
        speaker: "Даша Волга",
        text: "Эй, клуб одиноких сердец, привет из Ханты-Мансийска! Я в магистратуре на супер-экономиста учусь, Figma — мой вайб, Stray Kids — мой антистресс. Кстати, видела тут шкаф антикварный"
    },

    // ===== Переход к шкафу =====

    {

        characters: [],
        speaker: "Катя",
        text: "Даша, тоже видела, крутой блин. Вероника, откуда он? Ты как-то рассказывала про этот старый шкаф от бабушки. Тот, что в наследство достался, с какими-то странными резьбами. Давай покажи, а? Новогоднее приключение!"
    },

    {
        background: "shkaf",
        transition: "fade",
        characters: [],
        speaker: "Вероника",
        text: "Ой, Белка, ты как ребёнок. Ладно, девки, пошли в комнату. Шкаф этот — антиквариат, бабушка в детстве говорила, чтобы я его не открывала, там бабайка'. Я его в итоге не открывала толком, пыльным хламом стал"
    },

    {
        characters: [],
        speaker: null,
        text: "Они подходят к шкафу. Вероника решила всё же открыть дверцу, но она заперта. Она вспомнила, что был ключ в ящике, и все вместе открывают. Внутри — не одежда, а вихрь света и ветра. Вдруг их засасывает внутрь!"
    },

    {
        background: "black",
        transition: "flash",
        music: "mysterious_theme",
        characters: [],
        speaker: null,
        text: "Мир кружится. Когда они приходят в себя, вокруг — знакомый класс. Идёт урок. Они в той школе, отдалённо похожую на ту, в которой они учились, но что-то не то... Учитель что-то говорит, но голос доносится как сквозь вату..."
    },

    // ===== В прошлом: На Уроке =====

    {
        label: "school_past",
        autoSave: true,
        background: "class_day",
        transition: "fade",
        characters: [
            { name: "dasha", sprite: "neutral", position: "center" },
            { name: "veronika", sprite: "neutral", position: "left" },
            { name: "diana", sprite: "neutral", position: "right" }
        ],
        speaker: null,
        text: "Девушки переглядываются. Они на уроке в своём классе, всё как в школьные годы. Но что-то не так..."
    },

    {
        characters: [
            { name: "dasha", sprite: "sad", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Подождите... Нас было шестеро. Где Катя?!"
    },

    {
        characters: [
            { name: "veronika", sprite: "thinking", position: "left" },
            { name: "polina", sprite: "neutral", position: "right" }
        ],
        speaker: "Вероника",
        text: "Бля... Белка. Кати нет. Она была с нами у шкафа!"
    },

    {
        characters: [
            { name: "diana", sprite: "sad", position: "left" },
            { name: "liza", sprite: "sad", position: "right" }
        ],
        speaker: "Диана",
        text: "Это не смешно. Мы были вместе, а теперь нас пятеро."
    },

    {
        speaker: "Лиза",
        text: "Может, она попала в другое место? Или..."
    },

    {
        characters: [
            { name: "polina", sprite: "thinking", position: "center" }
        ],
        speaker: "Полина",
        text: "Тихо. Сейчас урок. Обсудим после занятий. Нельзя привлекать внимание"
    },

    {
        speaker: null,
        text: "Учитель смотрит на девушек подозрительно. Даша чуть не выдаёт их..."
    },

    {
        characters: [
            { name: "dasha", sprite: "neutral", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Я не могу сидеть спокойно! Катя пропала!",
        choiceId: "panic_choice",
        choices: [
            { text: "😤 Встать и уйти с урока", goto: "leave_class_early" },
            { text: "🤫 Сдержаться и дождаться конца", goto: "wait_for_class_end" }
        ]
    },

    // Уйти с урока досрочно
    {
        label: "leave_class_early",
        speaker: null,
        text: "Даша резко встаёт и выходит из класса. Учитель кричит вслед, но ей плевать."
    },

    {
        background: "coridor",
        transition: "fade",
        characters: [
            { name: "veronika", sprite: "thinking", position: "left" },
            { name: "diana", sprite: "neutral", position: "right" }
        ],
        speaker: "Вероника",
        text: "Бля, Даша! Мы за тобой!"
    },

    {
        speaker: null,
        text: "Все пятеро выбегают из класса. Учитель грозит наказанием, но сейчас это неважно.",
        goto: "after_class"
    },

    // Дождаться конца урока
    {
        label: "wait_for_class_end",
        speaker: null,
        text: "Даша с трудом сдерживается. Минуты тянутся как часы. Наконец, звонок!"
    },

    {
        speaker: "Лиза",
        text: "Good job, Даша. Терпение — ключ к успеху.",
        goto: "after_class"
    },

    // ===== После Уроков: Закат =====

    {
        label: "after_class",
        background: "class_sunset",
        transition: "fade",
        music: "emotional_theme",
        characters: [
            { name: "dasha", sprite: "sad", position: "center" },
            { name: "veronika", sprite: "thinking", position: "left" },
            { name: "diana", sprite: "neutral", position: "right" }
        ],
        speaker: null,
        text: "Закат. Класс пуст. Пятеро подруг собрались у окна, за которым садится солнце тёпло-золотистым окрасом"
    },

    {
        speaker: "Даша Волга",
        text: "Итак. Мы в прошлом. В нашей школе. И Белки нет. Что, блять, происходит?"
    },

    {
        characters: [
            { name: "veronika", sprite: "thinking", position: "center" }
        ],
        speaker: "Вероника",
        text: "Шкаф бабушки походу был артефактом. Я читала про такое в архивах — временные порталы. Но почему Катя пропала?"
    },

    {
        characters: [
            { name: "diana", sprite: "sad", position: "left" },
            { name: "polina", sprite: "thinking", position: "right" }
        ],
        speaker: "Диана",
        text: "Это как в фильмах... Только сейчас это реально, и мне страшно."
    },

    {
        speaker: "Полина",
        text: "Страх — естественная реакция. Но паника нам не поможет. Нужен план."
    },

    {
        characters: [
            { name: "liza", sprite: "sad", position: "center" }
        ],
        speaker: "Лиза",
        text: "Катя... Я вспоминаю, как мы с ней в детстве играли. Она боялась темноты, а сейчас одна где-то..."
    },

    {
        characters: [
            { name: "dasha", sprite: "neutral", position: "left" },
            { name: "veronika", sprite: "neutral", position: "right" }
        ],
        speaker: "Даша Волга",
        text: "Хватит ныть! Белка сильная, она справится. А мы должны её найти."
    },

    {
        speaker: "Вероника",
        text: "Даша права. Бабушка не случайно оставила мне шкаф. Может, это испытание? Либо мы просто перебрали с алкоголем..."
    },

    {
        characters: [
            { name: "polina", sprite: "neutral", position: "left" },
            { name: "liza", sprite: "neutral", position: "right" }
        ],
        speaker: "Полина",
        text: "Так, я так позорится не собиралась, но логика такова:это реальность, шкаф перенёс нас сюда. Значит, здесь есть ответы. Нужно найти информацию о шкафе"
    },

    {
        speaker: "Лиза",
        text: "И найти Катю. Она где-то здесь, я чувствую. Friendship is magic, как говорится!"
    },

    {
        characters: [
            { name: "diana", sprite: "happy", position: "center" }
        ],
        speaker: "Диана",
        text: "Ок, план! Разделимся или пойдём вместе? Где можно узнать про старые артефакты?"
    },

    {
        characters: [
            { name: "dasha", sprite: "thinking", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Вместе. Не разбредаемся, мы уже потеряли Белку — не хочу потерять ещё кого-то. Решайте, куда идём!"
    },

    // ===== Первая Развилка =====

    {
        label: "first_choice",
        background: "class_sunset",
        characters: [
            { name: "dasha", sprite: "neutral", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Куда пойдём искать информацию?",
        choiceId: "investigation_choice_1",
        choices: [
            { text: "📚 Библиотека — там старые книги", goto: "branch_library" },
            { text: "🔧 Гаражи — может, кто-то что-то видел", goto: "branch_garages" },
            { text: "🏫 Пройтись по школе — осмотреться", goto: "branch_school" }
        ]
    },

    // Ветка: Библиотека (+lore о шкафе)
    {
        label: "branch_library",
        autoSave: true,
        background: "library",
        characters: [
            { name: "veronika", sprite: "thinking", position: "center" }
        ],
        speaker: "Вероника",
        text: "Здесь должны быть старые записи... Может, найдём что-то о бабушкином шкафе."
    },

    {
        characters: [
            { name: "polina", sprite: "neutral", position: "left" },
            { name: "liza", sprite: "neutral", position: "right" }
        ],
        speaker: "Полина",
        text: "Логически, если шкаф — артефакт, должны быть записи. Даша, ты ведь дизайнер — помоги искать по визуалу."
    },

    {
        characters: [
            { name: "dasha", sprite: "neutral", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Окей, окей. Если бы я делала это в Figma, искала бы по тегам... Но тут бумага. Смотрим 'антиквариат', 'порталы', 'шкафы'?"
    },

    {
        speaker: null,
        text: "После часа поисков Вероника находит старую краеведческую книгу..."
    },

    {
        characters: [
            { name: "veronika", sprite: "happy", position: "center" }
        ],
        speaker: "Вероника",
        text: "Нашла! 'Легенды старого города'. Тут написано: 'Шкаф времён — артефакт, созданный в 1920-х. Открывается для ищущих, закрывается для сомневающихся.'"
    },

    {
        speaker: "Лиза",
        text: "Creepy... So the wardrobe has a mind of its own?"
    },

    {
        speaker: "Вероника",
        text: "Похоже на то. И тут есть примечание: 'Второй шкаф-близнец находится у старых гаражей'. Бля, это же рядом со школой!"
    },

    {
        speaker: null,
        text: "Старый библиотекарь подходит: 'Если ищете про гаражи — там Пахом живёт. Странный тип, но знает все местные тайны...'",
        goto: "continue_to_garages"
    },

    // Ветка: Школа
    {
        label: "branch_school",
        background: "school",
        characters: [
            { name: "diana", sprite: "neutral", position: "left" },
            { name: "polina", sprite: "neutral", position: "right" }
        ],
        speaker: "Диана",
        text: "Школа та же, но мы тут чужие..."
    },
    {
        speaker: null,
        text: "Они бродят по школе, но никто ничего не знает. Одноклассник советует: 'Если хотите тайны — идите к гаражам, там обычно всякое происходит...'",
        goto: "continue_to_garages"
    },



    // ===== ГАРАЖИ: Встреча с Пахомом =====

    {
        label: "branch_garages",
        background: "garazh_day",
        music: "mysterious_theme",
        characters: [],
        speaker: null,
        text: "Девушки подходят к гаражам. Вечереет. Между ржавыми гаражами слышится шуршание..."
    },

    {
        label: "continue_to_garages",
        background: "garazh_day",
        characters: [
            { name: "pakhom", sprite: "neutral", position: "center" }
        ],
        speaker: null,
        text: "Из-за мусорного бака вылезает странный человек в рваной одежде. Он держит один грязный тапок и глядит на девушек. Перегаром несёт сильнее чем от мусорки..."
    },

    {

        characters: [
            { name: "pakhom", sprite: "neutral", position: "center" }
        ],
        speaker: "Пахом",
        text: "Эээ, бля! Стоят!1 м.м.м..м... Не подходыте, блин! Видыте этот таПОК? Он заминированный! Бум — и нету вас! хе-хе"
    },

    {
        characters: [
            { name: "dasha", sprite: "neutral", position: "left" },
            { name: "pakhom", sprite: "neutral", position: "right" }
        ],
        speaker: "Даша Волга",
        text: "Эм... Привет. Мы ищем... информацию. Ты Пахом?"
    },

    {
        music: "fun_theme",
        characters: [
            { name: "pakhom", sprite: "neutral", position: "center" }
        ],
        speaker: "Пахом",
        text: "Пахом, да, это ияя. Хозяин этих гаражей, мляя! И этого тапка. Заминированного, между прочим! Второй потерял... эх...елки палы..."
    },

    {
        characters: [
            { name: "veronika", sprite: "thinking", position: "left" },
            { name: "pakhom", sprite: "neutral", position: "right" }
        ],
        speaker: "Вероника",
        text: "Слушай, Пахом. Мы ищем девушку. В такой же форме как и мы, весёлая. Катей звать, но может откликаться на 'Белку'. Не видел?"
    },

    {
        characters: [
            { name: "pakhom", sprite: "neutral", position: "center" }
        ],
        speaker: "Пахом",
        text: "Белка? Это которая как белка, или как 'белку словить'? У меня тут белки бегают. Наглые твари, орехи воруют, может они бляха муха мой тапок спиздили!"
    },

    {
        characters: [
            { name: "liza", sprite: "neutral", position: "left" },
            { name: "pakhom", sprite: "neutral", position: "right" }
        ],
        speaker: "Лиза",
        text: "Прозвище это! Девушка. Школьная форма. Катя её зовут. Видел?"
    },

    {
        characters: [
            { name: "pakhom", sprite: "aggressive", position: "center" }
        ],
        speaker: "Пахом",
        text: "А, ДЕВКА! Хм... Может, и видел. Недели две назад. Тоже про шкаф какой-то спрашивала. Но я ничего не скажу! НИ-ЧЕ-ГО НИХУЯ! Да мне ваще пох-ую"
    },

    {
        speaker: "Пахом",
        text: "Хотяяя...Пока... пока вы не найдёте мой второй тапок! Священный тапочек!"
    },

    {
        characters: [
            { name: "diana", sprite: "neutral", position: "left" },
            { name: "polina", sprite: "thinking", position: "right" }
        ],
        speaker: "Диана",
        text: "Погоди... Тапок? Мы ищем человека, а ты про обувь?"
    },

    {
        speaker: "Полина",
        text: "Это какой-то абсурд. Мы теряем время."
    },

    {
        characters: [
            { name: "pakhom", sprite: "aggressive", position: "center" }
        ],
        speaker: "Пахом",
        text: "ЭТО НЕ ПРОСТО ОБУВЬ! Это ПАРА заминированных тапок! Вместе они — мощь! По одному — хрень! Я уж 15 лет их собираю!"
    },

    {
        speaker: "Пахом",
        text: "Этот тапок прошёл через войны, революции, перестройку! Он видел вещи, которые вам и не снились! У меня кроме них больше ничего нет..."
    },

    {
        characters: [
            { name: "dasha", sprite: "neutral", position: "left" },
            { name: "pakhom", sprite: "neutral", position: "right" }
        ],
        speaker: "Даша Волга",
        text: "Окей, окей, поняли. Тапок важный. А что будет, если мы найдём второй?"
    },

    {
        speaker: "Пахом",
        text: "Тогда будет ПАРА! И я расскажу про девку вашу. Сделка, бля! Честная нахуй. Я слова держу е-мое!"
    },

    {
        characters: [
            { name: "diana", sprite: "happy", position: "left" },
            { name: "pakhom", sprite: "neutral", position: "right" }
        ],
        speaker: "Диана",
        text: "А если мы найдём ТРИ тапка? Будет супер-мощь?"
    },

    {
        characters: [
            { name: "pakhom", sprite: "aggressive", position: "center" }
        ],
        speaker: "Пахом",
        text: "ТРИ?! Не шути так! Если будет три — конец миру нахуй! Я видел это в снах! Апокалипсис тапок!"
    },

    {
        characters: [
            { name: "dasha", sprite: "neutral", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Ладно, ладно, успокойся. Что делаем, девки?",
        choiceId: "slipper_choice",
        choices: [
            { text: "🗺️ Помочь Пахому (открыть карту)", goto: "slipper_quest_start" },
            { text: "😏 Подшутить над тапками", goto: "joke_about_slippers" },
            { text: "🚫 Отказаться и уйти", goto: "refuse_pakhom" }
        ]
    },

    // Подшутить
    {
        label: "joke_about_slippers",
        characters: [
            { name: "diana", sprite: "happy", position: "left" },
            { name: "pakhom", sprite: "aggressive", position: "right" }
        ],
        speaker: "Диана",
        text: "А что, если твои тапки — просто обычный тапок? Не заминированная?"
    },

    {
        characters: [
            { name: "pakhom", sprite: "aggressive", position: "center" }
        ],
        speaker: "Пахом",
        text: "КАК ТЫ СМЕЕШЬ?! Я их сам разминировал и потом снова заминировал! В 1987! У меня инструкция была из журнала 'Юный техник'!"
    },

    {
        characters: [
            { name: "polina", sprite: "thinking", position: "left" },
            { name: "pakhom", sprite: "neutral", position: "right" }
        ],
        speaker: "Полина",
        text: "...Ладно, извини, Пахом. Мы пошутили. Поможем найти тапок.",
        goto: "slipper_quest_start"
    },

    // ===== КВЕСТ: Поиск Тапка =====

    {
        label: "slipper_quest_start",
        background: "garazh_day",
        characters: [
            { name: "pakhom", sprite: "neutral", position: "center" }
        ],
        speaker: "Пахом",
        text: "О, молодцы! Вижу — серьёзные девки, мля!"
    },
    {
        speaker: "Пахом",
        text: "Тапок я потерял где-то тут... может, в школе забыл, может, в парке свалился, может, в библиотеке... Память не та уже, знаете, может проебал их в картах с пачанами"
    },
    {
        characters: [
            { name: "veronika", sprite: "thinking", position: "left" },
            { name: "pakhom", sprite: "neutral", position: "right" }
        ],
        speaker: "Вероника",
        text: "В библиотеке?! Ты туда ходишь?"
    },

    {
        speaker: "Пахом",
        text: "А что? Я люблю почитать. Особенно про инопланетян и заговоры, иногда Достоевского. Ищите давайте!"
    },

    {
        speaker: null,
        text: "Открывается карта местности. Нужно найти второй тапок Пахома!",
        action: "startSlipperQuest",
        showMap: "slipper_quest"
    },

    // Сцена после нахождения тапка
    {
        label: "slipper_quest_found",
        background: "garazh_day",
        music: "fun_theme",
        characters: [
            { name: "pakhom", sprite: "neutral", position: "center" }
        ],
        speaker: null,
        text: "Девушки возвращаются к Пахому с найденным тапком, заминированным..."
    },

    {
        characters: [
            { name: "dasha", sprite: "happy", position: "left" },
            { name: "pakhom", sprite: "neutral", position: "right" }
        ],
        speaker: "Даша Волга",
        text: "Вот твой тапок, Пахом. Теперь рассказывай!"
    },

    {
        characters: [
            { name: "pakhom", sprite: "neutral", position: "center" }
        ],
        speaker: "Пахом",
        text: "О! Мой второй тапок! ЗАМИНИРОВАННЫЙЙ!!! Теперь у меня два заминированных тапка! Мощь восстановлена!"
    },

    {
        speaker: "Пахом",
        text: "Ладно, сделка есть сделка. Девку вашу видел. Недели две назад. В такой же школьной форме, растерянная, бегала тут у гаражей..."
    },

    {
        characters: [
            { name: "veronika", sprite: "thinking", position: "left" },
            { name: "pakhom", sprite: "neutral", position: "right" }
        ],
        speaker: "Вероника",
        text: "Две недели? Пахом, ты бредишь? Мы зашли в шкаф пять минут назад!"
    },

    {
        speaker: "Полина",
        text: "Стоп. Теория относительности. Внутри червоточины время нелинейно. Для нас прошли минуты, для неё здесь — дни. Девочки, мы должны спешить, две недели в чужом времени могут свести с ума"
    },
    {

        speaker: "Пахом",
        text: "Хех. Время здесь странное. Она искала шкаф. Тот, что у третьего гаража. Сказала, что он — портал."
    },

    {
        characters: [
            { name: "dasha", sprite: "sad", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Шкаф у гаражей?! Такой же, как у Вероники?!"
    },

    {
        speaker: "Пахом",
        text: "Да. Большой, деревянный, с резьбой. Она туда залезла и... исчезла. Больше не видел."
    },

    {
        characters: [
            { name: "polina", sprite: "thinking", position: "center" }
        ],
        speaker: "Полина",
        text: "Значит, Катя попала сюда раньше нас. И ушла через другой шкаф..."
    },

    {
        speaker: null,
        text: "Девушки переглядываются. Нужно найти шкаф у гаражей!",
        goto: "find_wardrobe"
    },

    // Отказ от квеста
    {
        label: "refuse_pakhom",
        background: "garazh_day",
        characters: [
            { name: "pakhom", sprite: "aggressive", position: "center" }
        ],
        speaker: "Пахом",
        text: "Не хотите — не надо! Ничего не скажу! Мне ваще ПОХУЮ!"
    },

    {
        characters: [
            { name: "dasha", sprite: "sad", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Чёрт... Без него ничего не узнаем. Может, вернёмся и поможем?",
        choiceId: "return_choice",
        choices: [
            { text: "🔙 Вернуться и помочь Пахому", goto: "slipper_quest_start" },
            { text: "🚶 Уйти и искать самим", goto: "search_alone" }
        ]
    },

    // Ищем сами (PENALTY — время уходит!)
    {
        label: "search_alone",
        background: "school_night",
        music: "sad_theme",
        characters: [
            { name: "dasha", sprite: "sad", position: "center" }
        ],
        speaker: null,
        text: "Без подсказки Пахома девушки бродят по окрестностям. Часы превращаются в ночь..."
    },

    {
        characters: [
            { name: "polina", sprite: "thinking", position: "left" },
            { name: "diana", sprite: "sad", position: "right" }
        ],
        speaker: "Полина",
        text: "Вероятность найти шкаф без координат — около 3%. Мы теряем время."
    },

    {
        speaker: "Диана",
        text: "Бля, почему мы не помогли этому бомжу? Теперь ночь, холодно, и ничего..."
    },

    {
        background: "garazh_night",
        characters: [
            { name: "veronika", sprite: "sad", position: "center" }
        ],
        speaker: "Вероника",
        text: "Подождите... Я слышала легенду от бабушки. 'Шкаф времён закрывается для сомневающихся'. Если мы слишком долго думали..."
    },

    {
        speaker: null,
        text: "Они находят место, где должен быть шкаф. Но вместо шкафа — только старая стена гаража."
    },

    {
        characters: [
            { name: "liza", sprite: "sad", position: "left" },
            { name: "dasha", sprite: "sad", position: "right" }
        ],
        speaker: "Лиза",
        text: "No... The wardrobe is gone. We waited too long."
    },

    {
        speaker: "Даша Волга",
        text: "Катя... Мы потеряли её? Нет. Нет! Вернёмся к Пахому, он должен знать что-то ещё!",
        choiceId: "search_alone_choice",
        choices: [
            { text: "🔙 Вернуться к Пахому (последний шанс)", goto: "slipper_quest_start" },
            { text: "😢 Сдаться и уйти домой", goto: "bad_ending_early" }
        ]
    },

    // Ранняя плохая концовка
    {
        label: "bad_ending_early",
        background: "first_scene",
        music: "sad_theme",
        characters: [
            { name: "dasha", sprite: "sad", position: "center" }
        ],
        speaker: null,
        text: "Девушки возвращаются домой через какой-то случайный проход. Новогодний вечер. Но их теперь пятеро."
    },

    {
        speaker: "Даша Волга",
        text: "Мы даже не попытались по-настоящему... Катя осталась там.",
        goto: "bad_ending"
    },

    // ===== Поиск Шкафа у Гаражей =====

    {
        label: "find_wardrobe",
        autoSave: true,
        background: "garazh_night",
        transition: "fade",
        music: "mysterious_theme",
        characters: [
            { name: "dasha", sprite: "neutral", position: "center" },
            { name: "veronika", sprite: "thinking", position: "left" }
        ],
        speaker: null,
        text: "Ночь. Холодный ветер гуляет между гаражами. Где-то вдалеке лает собака. Девушки пробираются к третьему ряду..."
    },

    {
        characters: [
            { name: "polina", sprite: "neutral", position: "left" },
            { name: "liza", sprite: "sad", position: "right" }
        ],
        speaker: "Полина",
        text: "Тихо. Слышите? Какой-то звук..."
    },

    {
        speaker: "Лиза",
        text: "Это просто ветер... правда? Мне страшно..."
    },

    {
        characters: [
            { name: "diana", sprite: "neutral", position: "center" }
        ],
        speaker: "Диана",
        text: "Держимся вместе. Мы же клуб!"
    },

    {
        characters: [
            { name: "veronika", sprite: "happy", position: "center" }
        ],
        speaker: "Вероника",
        text: "Вот он! Смотрите! Точно такой же, как бабушкин..."
    },

    {
        characters: [],
        speaker: null,
        text: "Перед ними — старый деревянный советский шкаф. Он стоит между гаражами, покрытый пылью и паутиной. Лунный свет падает на дверцы, создавая жуткие тени..."
    },

    {
        characters: [
            { name: "dasha", sprite: "thinking", position: "left" },
            { name: "veronika", sprite: "thinking", position: "right" }
        ],
        speaker: "Даша Волга",
        text: "Бля... Он как будто ждёт нас. Смотрите — дверцы приоткрыты."
    },

    {
        speaker: "Вероника",
        text: "Бабушка говорила: 'Шкаф открывается только для тех, кто ищет'. Катя искала нас... или мы её?"
    },

    {
        characters: [
            { name: "polina", sprite: "thinking", position: "center" }
        ],
        speaker: "Полина",
        text: "Логика подсказывает: если Катя прошла через этот шкаф, мы можем найти её там же. Но риск..."
    },

    {
        characters: [
            { name: "liza", sprite: "neutral", position: "left" },
            { name: "diana", sprite: "neutral", position: "right" }
        ],
        speaker: "Лиза",
        text: "Риск есть, но Катя — наша подруга. We can't leave her behind."
    },

    {
        speaker: "Диана",
        text: "Мы вместе прошли через столько всего. Это не конец — это просто ещё одно приключение."
    },

    {
        characters: [
            { name: "dasha", sprite: "neutral", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Момент истины. Катя ждёт нас. Что решаем, клуб?",
        choiceId: "wardrobe_choice",
        choices: [
            { text: "🚪 Войти в шкаф вместе", goto: "enter_wardrobe" },
            { text: "⏳ Подождать и подумать", goto: "think_before_enter" },
            { text: "🏃 Уйти домой без Кати", goto: "leave_without_katya" }
        ]
    },

    // ===== ФИНАЛ 1: Войти в шкаф (Хорошая концовка) =====
    {
        label: "enter_wardrobe",
        autoSave: true,
        background: "black",
        transition: "flash",
        music: "mysterious_theme",
        characters: [],
        speaker: null,
        text: "Девушки переглядываются. Даша протягивает руки, и все берутся за них, образуя круг."
    },

    {
        speaker: "Даша Волга",
        text: "Клуб одиноких сердец... Вместе. На счёт три. Раз... Два... ТРИ!"
    },

    {
        speaker: null,
        text: "Они шагают в шкаф вместе. Снова вихрь света, ощущение падения сквозь время и пространство. Мир растворяется..."
    },

    {
        speaker: null,
        text: "Секунды... Минуты... Время здесь течёт иначе. Что для них миг — для кого-то могут быть недели..."
    },

    {
        speaker: null,
        text: "Когда они приходят в себя — они в другом месте. Знакомый класс. Солнечный свет. И перед ними..."
    },

    {
        background: "class_day",
        transition: "fade",
        music: "fun_theme",
        characters: [
            { name: "katya", sprite: "happy", position: "center" }
        ],
        speaker: null,
        text: "Катя! Она стоит у окна, смотрит на них с невероятным облегчением. Её глаза полны слёз."
    },

    {
        characters: [
            { name: "dasha", sprite: "happy", position: "left" },
            { name: "katya", sprite: "happy", position: "right" }
        ],
        speaker: "Катя",
        text: "ДЕВКИ!!! Вы пришли! Я... я думала, вы меня бросили!"
    },

    {
        speaker: "Даша Волга",
        text: "Белка! Мы же только что вошли в шкаф... Сколько ты тут?"
    },

    {
        speaker: "Катя",
        text: "Две недели, бля! ДВЕ НЕДЕЛИ! Время в этом месте — полный пиздец!"
    },

    {
        characters: [
            { name: "polina", sprite: "thinking", position: "center" }
        ],
        speaker: "Полина",
        text: "Интересно... Временной дилатация. Для нас прошли часы, для неё — недели. Это объясняет легенды о шкафе."
    },

    {
        characters: [
            { name: "katya", sprite: "happy", position: "left" },
            { name: "veronika", sprite: "happy", position: "right" }
        ],
        speaker: "Катя",
        text: "Мне похуй на легенды! Главное — вы здесь! Пахом с его тапками — мой новый nightmare, бля!"
    },

    {
        speaker: "Даша Волга",
        text: "Белка!!! Мы никогда бы тебя не бросили! Это же клуб одиноких сердец!"
    },

    {
        characters: [
            { name: "veronika", sprite: "happy", position: "left" },
            { name: "liza", sprite: "happy", position: "right" }
        ],
        speaker: "Вероника",
        text: "Бабушкин шкаф привёл нас к тебе. Я знала — семейная магия не подведёт."
    },

    {
        speaker: "Лиза",
        text: "We found you! I knew we would! BLYAAA"
    },

    {
        characters: [
            { name: "diana", sprite: "happy", position: "left" },
            { name: "polina", sprite: "happy", position: "right" }
        ],
        speaker: "Диана",
        text: "Это было самое кринжовое приключение в моей жизни. Но bоже, как я рада тебя видеть!"
    },

    {
        speaker: "Полина",
        text: "Все расчёты верны. Клуб воссоединён. Теперь, нужно как-то вернутся в Лысьву, в наше время"
    },

    {
        speaker: null,
        text: "Катя бросается к подругам. Они обнимаются, смеются и плачут одновременно. Шесть сердец снова вместе."
    },
    // Добавить новую ветку сюжета
    {
        characters: [
            { name: "veronika", sprite: "thinking", position: "center" }
        ],
        speaker: "Вероника",
        text: "Шкаф у гаражей — обратный портал. Бабушка специально оставила его. Пора домой, девочки!"
    },

    {
        speaker: null,
        text: "Все шестеро подруг входят в шкаф, держась за руки. Вспышка — и они снова в квартире Вероники. Новогодняя ночь. Часы бьют полночь.",

        goto: "good_ending"
    },

    // ===== ФИНАЛ 2: Подождать (Нейтральная концовка — Петля) =====
    {
        label: "think_before_enter",
        background: "garazh_night",
        music: "sad_theme",
        characters: [
            { name: "polina", sprite: "thinking", position: "center" }
        ],
        speaker: "Полина",
        text: "Подождите... Что если мы застрянем? Нужно подумать."
    },

    {
        speaker: null,
        text: "Пока они думают, начинается рассвет. Мир мерцает..."
    },

    {
        background: "class_day",
        transition: "dissolve",
        characters: [
            { name: "dasha", sprite: "sad", position: "center" }
        ],
        speaker: null,
        text: "И вдруг — они снова в классе. Снова день. Снова урок. Петля времени сбросилась!"
    },

    {
        speaker: "Даша Волга",
        text: "Бля... Опять?! Мы снова в начале!",
        goto: "loop_ending"
    },

    // ===== ФИНАЛ 3: Уйти без Кати (Плохая концовка) =====
    {
        label: "leave_without_katya",
        background: "garazh_night",
        music: "sad_theme",
        characters: [
            { name: "diana", sprite: "sad", position: "left" },
            { name: "liza", sprite: "sad", position: "right" }
        ],
        speaker: "Диана",
        text: "Мы не можем рисковать. Что если не вернёмся?"
    },

    {
        speaker: "Лиза",
        text: "Но Катя... мы не можем её бросить..."
    },

    {
        speaker: null,
        text: "Несмотря на сомнения, страх побеждает. Девушки уходят от шкафа..."
    },

    {
        background: "first_scene",
        transition: "fade",
        characters: [],
        speaker: null,
        text: "Каким-то образом они находят дорогу обратно в настоящее. Новогодний вечер. Квартира Вероники. Но их теперь пятеро."
    },

    {
        characters: [
            { name: "dasha", sprite: "sad", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Мы... мы оставили Белку там...",
        goto: "bad_ending"
    },

    // ===== КОНЦОВКИ =====

    // Хорошая концовка — Воссоединение с Катей
    {
        label: "good_ending",
        background: "first_scene",
        music: "ending_theme",
        characters: [],
        speaker: null,
        text: "Новогодняя ночь. Квартира Вероники. Шестеро подруг собрались вместе — теперь по-настоящему."
    },

    {
        characters: [
            { name: "katya", sprite: "happy", position: "center" }
        ],
        speaker: "Катя",
        text: "Девки!!! Я думала, вы меня бросили! Две недели одна в этом прошлом... с Пахомом и его тапками ебучими, которые могли в любой момент взорваться!"
    },

    {
        characters: [
            { name: "dasha", sprite: "happy", position: "left" },
            { name: "katya", sprite: "happy", position: "right" }
        ],
        speaker: "Даша Волга",
        text: "Белка! Мы никогда тебя не бросим!"
    },

    {
        characters: [
            { name: "veronika", sprite: "happy", position: "left" },
            { name: "katya", sprite: "happy", position: "right" }
        ],
        speaker: "Вероника",
        text: "Шкаф спас тебя. Теперь я знаю — семейные реликвии хранят магию"
    },

    {
        speaker: "Катя",
        text: "Слушай, а этот Пахом реально ебанутый! Он мне две недели рассказывал про устройствл заминированные тапки и инопланетян!"
    },

    {
        characters: [
            { name: "diana", sprite: "happy", position: "left" },
            { name: "polina", sprite: "happy", position: "right" }
        ],
        speaker: "Диана",
        text: "Ха! Пахом — легенда! Мы его тапок по всему району искали!"
    },

    {
        speaker: "Полина",
        text: "Логика подсказывает: без этого тапка мы бы тебя не нашли, Белка."
    },

    {
        characters: [
            { name: "liza", sprite: "happy", position: "left" },
            { name: "katya", sprite: "happy", position: "right" }
        ],
        speaker: "Лиза",
        text: "Let's never split up again! Клуб — это семья."
    },

    {
        speaker: "Катя",
        text: "Я так скучала! По городу, по вам, по нормальной еде! Пахом угощал меня какой-то бурдой из консервов..."
    },

    {
        characters: [
            { name: "dasha", sprite: "happy", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Стоп. Мы тут Новый Год празднуем или нет?! Шампанского!"
    },

    {
        characters: [
            { name: "katya", sprite: "happy", position: "left" },
            { name: "veronika", sprite: "happy", position: "center" },
            { name: "diana", sprite: "happy", position: "right" }
        ],
        speaker: null,
        text: "Все шестеро обнимаются. За окном взрываются фейерверки. Новогодняя ночь."
    },

    {
        speaker: "Катя",
        text: "За Клуб одиноких сердец! За дружбу, которая прошла сквозь время!"
    },

    {
        characters: [
            { name: "dasha", sprite: "happy", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Клуб одиноких сердец forever! 💖"
    },

    {
        speaker: null,
        text: "🎉 ХОРОШАЯ КОНЦОВКА: Катя спасена, клуб воссоединён! С Новым Годом! 🎄❤️",
        goto: "END"
    },

    // Петля (нейтральная)
    {
        label: "loop_ending",
        background: "class_night",
        music: "mysterious_theme",
        characters: [
            { name: "dasha", sprite: "sad", position: "center" }
        ],
        speaker: null,
        text: "Девушки застряли в петле времени. Каждый раз, когда они близки к разгадке — день начинается заново."
    },

    {
        speaker: null,
        text: "⏰ НЕЙТРАЛЬНАЯ КОНЦОВКА: Бесконечный цикл. Попробуйте другой выбор! 🔄",
        goto: "END"
    },

    // Плохая концовка
    {
        label: "bad_ending",
        background: "first_scene",
        music: "sad_theme",
        characters: [
            { name: "dasha", sprite: "sad", position: "left" },
            { name: "veronika", sprite: "sad", position: "right" }
        ],
        speaker: null,
        text: "Пятеро подруг молча смотрят на пустое место, где обычно сидела Катя. Шкаф Вероники навсегда заперт."
    },

    {
        speaker: "Вероника",
        text: "Мы должны были рискнуть..."
    },

    {
        speaker: null,
        text: "💀 ПЛОХАЯ КОНЦОВКА: Катя потеряна навсегда. Game Over. 😢",
        goto: "END"
    }
];

/**
 * Фоны
 */
const BACKGROUNDS = {
    first_scene: {
        file: "first_scene.png",
        description: "Первая сцена"
    },
    black: {
        file: "black.png",
        description: "Чёрный экран"
    },
    background: {
        file: "background.png",
        description: "Основной фон"
    },
    class: {
        file: "class.jpg",
        description: "Класс"
    },
    class_day: {
        file: "class_day.jpg",
        description: "Класс днём"
    },
    class_sunset: {
        file: "background.png",
        description: "Класс на закате"
    },
    class_night: {
        file: "class_night.jpg",
        description: "Класс ночью"
    },
    garazh_day: {
        file: "garazh_day.jpg",
        description: "Гараж днём"
    },
    garazh_night: {
        file: "garazh_night.jpg",
        description: "Гараж ночью"
    },
    coridor: {
        file: "coridor.png",
        description: "Коридор школы"
    },
    school: {
        file: "school_day.png",
        description: "Школа"
    },
    school_night: {
        file: "school_night.jpg",
        description: "Школа ночью"
    },
    shkaf: {
        file: "shkaf.png",
        description: "Шкаф"
    },
    // Новые локации для карты
    park: {
        file: "park.png",
        description: "Парк"
    },
    library: {
        file: "library.png",
        description: "Библиотека"
    },
    basement: {
        file: "basement.png",
        description: "Подвал школы"
    },
    map: {
        file: "map.png",
        description: "Карта местности"
    }
};

/**
 * Музыкальные треки
 */
const MUSIC = {
    main_theme: {
        file: "maintheme.mp3",
        name: "Главная тема"
    },
    mysterious_theme: {
        file: "mystery.mp3",
        name: "Таинственная мелодия"
    },
    fun_theme: {
        file: "fun.mp3",
        name: "Весёлая музыка"
    },
    emotional_theme: {
        file: "emotional.mp3",
        name: "Эмоциональный момент"
    },
    ending_theme: {
        file: "ending.mp3",
        name: "Финальная тема"
    },
    sad_theme: {
        file: "sad.mp3",
        name: "Грустная мелодия"
    }
};

/**
 * Звуковые эффекты
 */
const SFX = {
    click: {
        file: "click.mp3",
        description: "Клик по диалогу"
    },
    choice: {
        file: "choice.mp3",
        description: "Выбор варианта"
    },
    transition: {
        file: "transition.mp3",
        description: "Переход между сценами"
    },
    save: {
        file: "save.mp3",
        description: "Сохранение игры"
    },
    notification: {
        file: "notification.mp3",
        description: "Уведомление"
    }
};
