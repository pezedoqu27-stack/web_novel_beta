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
        text: "Новогодний вечер в Лысьве. Шесть подруг из 'Клуба одиноких сердец' собрались вместе. За окном снег, шампанское льётся, но настроение странное. Все разбрелись по городам, но вот они снова вместе — онлайн-чаты не то же самое"
    },

    {
        characters: [],
        speaker: "Вероника",
        text: "Девки, как же я соскучилась по нашим посиделкам. Помните, как в школе мы собирались в классе и трепались о всякой херне? Я тут в Сибири на раскопках была летом — нашла какую-то древнюю фигню, парень мой аж завидовал."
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
        text: "Девчонки, вы все такие романтичные. Я в Сургуте диплом по матану пишу, подрабатываю вожатой в лагере — детишки обожают, когда я тапиоку варю. Корейцы — моя слабость, K-pop и дорамы спасают. Парня нет, и ладно, фокус на карьере."
    },

    {
        characters: [],
        speaker: "Лиза",
        text: "Ха, Полина, ты строгая, как моя английская грамматика. Я в Лысьве с бейбиком Васей — Василисой, она уже болтает по-английски лучше меня. Бойфренд помогает, работает в кафе. Жизнь — сплошной зоопарк, но весело."
    },

    {
        characters: [],
        speaker: "Даша Волга",
        text: "Эй, клуб одиноких сердец, привет из Ханты-Мансийска! Я в магистратуре на супер-экономиста учусь, Figma осваиваю как графический дизайнер. Stray Kids — мой антистресс, а Шохзод, мой узбек, эту игру даже создал. Помните нашу школьную тайну? Похищение той тихони в классе... До сих пор мурашки."
    },

    // ===== Переход к шкафу =====

    {

        characters: [],
        speaker: "Катя",
        text: "Даша, ты права, блин. А помните, Вероника, ты про свой старый шкаф от бабушки рассказывала? Тот, что в наследство достался, с какими-то странными резьбами. Давай покажи, а? Новогоднее приключение!"
    },

    {
        background: "shkaf",
        transition: "fade",
        characters: [],
        speaker: "Вероника",
        text: "Ой, Белка, ты как ребёнок. Ладно, девки, пошли в комнату. Шкаф этот — антиквариат, бабушка говорила, в нём 'секреты времён'. Я его даже не открывала толком, пыльный хлам."
    },

    {
        characters: [],
        speaker: null,
        text: "Они подходят к шкафу. Вероника тянет дверцу, но она заперта. Катя находит ключ в ящике, и все вместе открывают. Внутри — не одежда, а вихрь света и ветра. Вдруг их засасывает внутрь!"
    },

    {
        background: "black",
        transition: "flash",
        music: "mysterious_theme",
        characters: [],
        speaker: null,
        text: "Мир кружится. Когда они приходят в себя, вокруг — знакомый класс в школе. День, солнце через окна. Они в школьной форме, как в прошлом. 'Клуб одиноких сердец' в полном сборе, но в школьные годы."
    },

    // ===== В прошлом: Класс =====

    {
        label: "school_past",
        background: "class_day",
        transition: "fade",
        music: "fun_theme",
        // Показываем всех персонажей (движок показывает до 3х, будем чередовать или покажем основных)
        characters: [
            { name: "dasha", sprite: "neutral", position: "center" },
            { name: "veronika", sprite: "neutral", position: "left" },
            { name: "katya", sprite: "neutral", position: "right" }
        ],
        speaker: "Даша Волга",
        text: "Что за хуйня? Мы в прошлом? В нашей школе? Смотрите, класс как был — доска, парты. Но мы в форме, как в 10-м классе!"
    },

    {
        characters: [
            { name: "veronika", sprite: "thinking", position: "left" },
            { name: "dasha", sprite: "neutral", position: "center" },
            { name: "katya", sprite: "neutral", position: "right" }
        ],
        speaker: "Вероника",
        text: "Бля, это как в моих раскопках — временной портал? Бабушкин шкаф, сука, был артефактом. Девки, мы в школе, когда та тихоня пропала. Помните, её звали... Маша? Мы тогда 'Клуб одиноких сердец' только создали."
    },

    {
        characters: [
            { name: "katya", sprite: "happy", position: "right" },
            { name: "veronika", sprite: "neutral", position: "left" },
            { name: "dasha", sprite: "neutral", position: "center" }
        ],
        speaker: "Катя",
        text: "Ого, приключение! Я чувствую себя как в клипе 'Руки вверх'. Давайте расследуем! Может, похищение связано с этим шкафом?"
    },

    {
        characters: [
            { name: "diana", sprite: "neutral", position: "left" }, // Диана появляется
            { name: "polina", sprite: "neutral", position: "right" } // Полина появляется
        ],
        speaker: "Диана",
        text: "Ха, кринж полный. Я экономист, а не детектив, но ок — оценим 'недвижимость' тайн. Мой гей-друг сказал бы: 'Девчонки, это ваш шанс на Дубай-level драму!'"
    },

    {
        speaker: "Полина",
        text: "Стоп, логика: мы в прошлом, чтобы разгадать похищение. Нужно план. Я как матанщица скажу — шаги: опросить одноклассников, проверить места."
    },

    {
        characters: [
            { name: "liza", sprite: "happy", position: "center" }
        ],
        speaker: "Лиза",
        text: "Точно, Полина. Я с Васей научилась терпению. Давайте аккуратно, не напугаем всех. English mode on: 'Let's investigate!'"
    },

    // ===== Первая развилка =====

    {
        background: "class_day",
        characters: [
            { name: "dasha", sprite: "neutral", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Ладно, клуб, что делать первым? Мы в классе днём, школа полная народу.",
        choiceId: "investigation_choice_1",
        choices: [
            { text: "🏫 Опросить учителей в классе", goto: "branch_teachers" },
            { text: "🌳 Пойти на улицу искать следы", goto: "branch_street" },
            { text: "🔧 Сходить к гаражам", goto: "branch_garages" }
        ]
    },

    // Ветка: Учителя
    {
        label: "branch_teachers",
        background: "class_day",
        characters: [
            { name: "dasha", sprite: "thinking", position: "center" },
            { name: "veronika", sprite: "neutral", position: "left" }
        ],
        speaker: "Даша Волга",
        text: "Давайте спросим учителей — они могли что-то видеть."
    },
    {
        speaker: "Вероника",
        text: "Я как историк поддерживаю — учителя знают всё."
    },
    {
        speaker: null,
        text: "Они опрашивают, но учителя ничего не знают. Зато находят записку в парте: 'Тихоня ушла к гаражам вечером'.",
        goto: "continue_investigation"
    },

    // Ветка: Улица
    {
        label: "branch_street",
        background: "school", // Улица/школа снаружи
        characters: [
            { name: "katya", sprite: "happy", position: "left" },
            { name: "diana", sprite: "happy", position: "right" }
        ],
        speaker: "Катя",
        text: "Улица — идеально! Может, кто-то видел подозрительных типов."
    },
    {
        speaker: "Диана",
        text: "Ха, как в моих кринж-историях. Идём!"
    },
    {
        speaker: null,
        text: "На улице они находят обронённый шарф тихони. Подсказка: 'Встреча в классе на закате'.",
        goto: "continue_investigation"
    },

    // Ветка: Гаражи
    {
        label: "branch_garages",
        background: "garazh_day",
        music: "sad_theme",
        characters: [
            { name: "polina", sprite: "thinking", position: "left" },
            { name: "liza", sprite: "neutral", position: "right" }
        ],
        speaker: "Полина",
        text: "Гаражи — логично, там тихо и подозрительно."
    },
    {
        speaker: "Лиза",
        text: "Да, но осторожно, девки."
    },
    {
        speaker: null,
        text: "У гаражей — следы борьбы. Кто-то шепчет: 'Похищение связано с прошлым школы'. Но вдруг тень..."
    },
    {
        choiceId: "garage_action",
        choices: [
            { text: "🏃‍♀️ Бежать обратно в класс", goto: "garage_run" },
            { text: "👂 Спрятаться и подслушать", goto: "garage_hide" }
        ]
    },
    {
        label: "garage_run",
        speaker: null,
        text: "Они бегут, но теряют подсказку.",
        goto: "continue_investigation"
    },
    {
        label: "garage_hide",
        speaker: null,
        text: "Подслушивают: 'Шкаф — ключ к тайне'. Круто!",
        goto: "continue_investigation"
    },

    // ===== Продолжение =====
    {
        label: "continue_investigation",
        background: "class_day",
        music: "emotional_theme",
        characters: [
            { name: "dasha", sprite: "sad", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Зацепки есть, но хуйня полная — мы в прошлом, а Маша вот-вот пропадёт. Клуб, план: сначала класс на закате, может, там что-то всплывёт. Потом улица вечером, гаражи ночью. Не разбредаемся, бля."
    },

    {
        characters: [
            { name: "veronika", sprite: "thinking", position: "left" },
            { name: "dasha", sprite: "sad", position: "center" },
            { name: "katya", sprite: "neutral", position: "right" }
        ],
        speaker: "Вероника",
        text: "Как историк скажу — это как сибирские раскопки: копай глубже. Шкаф бабушкин явно из той эпохи, может, Маша в него вляпалась."
    },

    {
        characters: [
            { name: "katya", sprite: "happy", position: "right" }
        ],
        speaker: "Катя",
        text: "Йо, Белка на связи! Представьте, если это как клип Жукова — 'Странный танец' в прошлом. Мой диплом по таможне учит: ищи контрабанду секретов!"
    },

    {
        characters: [
            { name: "diana", sprite: "happy", position: "left" },
            { name: "polina", sprite: "neutral", position: "right" }
        ],
        speaker: "Диана",
        text: "Ха, кринж-тайна уровня Дубая. Я оцениваю: риски высокие, но профит — разгадать похищение. Мой гей-друг бы сказал: 'Девчонки, это ваш эпик-сага!' Без бойфренда я в теме одиночества."
    },

    {
        speaker: "Полина",
        text: "Логика: рассчитаем шаги как матан. Опрос — 1, места — 2, выводы — 3. Корейцы в дорамах так расследуют, без паники. Я в лагере вожатой научилась — дети хуже тайн."
    },

    {
        characters: [
            { name: "liza", sprite: "happy", position: "center" }
        ],
        speaker: "Лиза",
        text: "Точно, Полина. С Васей я мастер терпения. Let's keep it cool, girls. Английский для маскировки, если что."
    },

    // Переход к классу на закате
    {
        label: "classroom_sunset",
        background: "class_sunset",
        characters: [
            { name: "dasha", sprite: "sad", position: "center" },
            { name: "veronika", sprite: "thinking", position: "left" },
            { name: "katya", sprite: "happy", position: "right" }
        ],
        speaker: null,
        text: "Солнце садится, класс окрашен оранжевым. Девушки роются в партах, находят старый дневник Маши: 'Боюсь шкафа в подвале... Он шепчет'."
    },

    {
        characters: [
            { name: "diana", sprite: "happy", position: "left" }, // behind dasha -> left in new scene
            { name: "polina", sprite: "neutral", position: "right" }
        ],
        speaker: "Даша Волга",
        text: "Бля, шкаф? Наш портал? Маша знала о нём раньше нас."
    },

    // Вторая развилка
    {
        choiceId: "investigation_choice_2",
        choices: [
            { text: "🏫 Проверить подвал школы", goto: "branch_basement" },
            { text: "🌆 Пойти на улицу вечером", goto: "branch_street_evening" },
            { text: "🌚 Сразу к гаражам ночью", goto: "branch_garages_night" }
        ]
    },

    // Ветка: Подвал
    {
        label: "branch_basement",
        background: "class_night", // Подвал = тёмный класс
        characters: [
            { name: "veronika", sprite: "neutral", position: "center" }
        ],
        speaker: "Вероника",
        text: "Подвал — моя стихия, как раскопки. Идём, девки."
    },
    {
        speaker: null,
        text: "В подвале — старый шкаф, похожий на Вероникин. Они открывают, но внутри тень: 'Вы не должны быть здесь'. Вспышка — и они еле убегают, но находят фото Маши с подозрительным типом у гаражей."
    },
    {
        characters: [
            { name: "katya", sprite: "angry", position: "right" }
        ],
        speaker: "Катя",
        text: "Сука, это как хоррор! Мой бойфренд бы обосрался.",
        goto: "deeper_investigation"
    },

    // Ветка: Улица вечером
    {
        label: "branch_street_evening",
        background: "school_night", // Вечер на улице
        characters: [
            { name: "diana", sprite: "happy", position: "center" }
        ],
        speaker: "Диана",
        text: "Улица — мой флоу, как тендеры в Дубае. Опросим народ."
    },
    {
        speaker: null,
        text: "На улице они говорят с одноклассником: 'Маша шла к гаражам вечером, с кем-то спорила'. Кринж-история: парень путает их с призраками."
    },
    {
        speaker: "Диана",
        text: "Ха, он подумал, мы из 'Три дня дождя' — мокрые от нервов!",
        goto: "deeper_investigation"
    },

    // Ветка: Гаражи ночью
    {
        label: "branch_garages_night",
        background: "garazh_night",
        characters: [
            { name: "polina", sprite: "thinking", position: "left" },
            { name: "liza", sprite: "neutral", position: "right" }
        ],
        speaker: "Полина",
        text: "Гаражи ночью — расчётный риск. Держим позу."
    },
    {
        speaker: "Лиза",
        text: "Осторожно, как с бейбиком на прогулке."
    },
    {
        speaker: null,
        text: "У гаражей — шум. Они прячутся, видят тень, похищающую Машу. Но это... их учитель? Выбор: вмешаться или наблюдать."
    },
    {
        choiceId: "garage_intervention",
        choices: [
            { text: "⚔️ Вмешаться и спасти Машу", goto: "garage_save" },
            { text: "📝 Наблюдать и записать", goto: "garage_watch" }
        ]
    },

    // Вмешаться
    {
        label: "garage_save",
        background: "class_day",
        speaker: null,
        text: "Они вмешиваются, но петля времени сбрасывается — просыпаются в классе днём снова. Минус: потеряли зацепку."
    },
    {
        speaker: "Даша Волга",
        text: "Бля, заново? Это петля!",
        goto: "deeper_investigation"
    },

    // Наблюдать
    {
        label: "garage_watch",
        speaker: null,
        text: "Видят: учитель прячет Машу в шкафу. Плюс: ключ — шкаф ведёт в будущее. Но Маша пропадает.",
        goto: "deeper_investigation"
    },

    // ===== ПЕТЛЯ ВРЕМЕНИ =====

    {
        label: "deeper_investigation",
        background: "class_night",
        transition: "dissolve",
        characters: [
            { name: "dasha", sprite: "sad", position: "center" },
            { name: "veronika", sprite: "neutral", position: "left" },
            { name: "katya", sprite: "neutral", position: "right" }
        ],
        speaker: "Даша Волга",
        text: "Петля времени, сука? Мы повторяем день похищения Маши, как в дешёвом sci-fi. Помните прошлые 'попытки'? В первой мы вмешались и сбросились. Нужно менять подход — спасём её, не ломая петлю."
    },
    {
        characters: [
            { name: "veronika", sprite: "thinking", position: "center" }
        ],
        speaker: "Вероника",
        text: "Бля, это как мои сибирские раскопки: каждый слой — новый факт. Шкаф — якорь петли, бабушка наверняка знала. В истории такие артефакты встречались в фольклоре Урала."
    },
    {
        characters: [
            { name: "katya", sprite: "happy", position: "center" }
        ],
        speaker: "Катя",
        text: "Ого, петля как ремикс 'Руки вверх' — крутишь заново! Я в Нижнем диплом пишу, но это круче таможни. Давайте в следующей итерации я отвлеку учителя, мой бойфренд научил флиртовать."
    },
    {
        characters: [
            { name: "diana", sprite: "happy", position: "left" },
            { name: "polina", sprite: "neutral", position: "right" }
        ],
        speaker: "Диана",
        text: "Кринж петля уровня Дубая — бесконечные тендеры ошибок. Я как экономист скажу: инвестируем в план, риски минимизируем. Мой гей-друг бы ржал: 'Девчонки, это ваша time-loop терапия одиночества!'"
    },
    {
        speaker: "Полина",
        text: "Логика петли: как бесконечный цикл в инфе. Мы помним, Маша — нет. Матан подсказывает: варьируем переменные. Я в Сургуте вожатой научилась — шаг за шагом, без паники. Корейские дорамы полны таких твистов."
    },
    {
        characters: [
            { name: "liza", sprite: "happy", position: "center" }
        ],
        speaker: "Лиза",
        text: "Спокойно, клуб. С Васей я в петлях рутины живу — завтрак, школа, сон. Английский поможет: 'Loop detected, girls!' Давайте сохраним Машу, не сломав всё."
    },

    // Переход в петлю: Сброс в класс днём
    {
        label: "loop_classroom",
        background: "class_day",
        characters: [
            { name: "dasha", sprite: "neutral", position: "center" },
            { name: "veronika", sprite: "neutral", position: "left" },
            { name: "katya", sprite: "happy", position: "right" }
        ],
        speaker: null,
        text: "Петля сбрасывается. Они снова в классе днём, в школьной форме. Но помнят предыдущие попытки. Маша сидит за партой, тихоня как всегда."
    },
    {
        characters: [
            { name: "dasha", sprite: "neutral", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Итерация два, бля. Маша здесь — следим за ней. Шкаф в подвале, учитель подозрительный. Что меняем?",
        choiceId: "loop_choice",
        choices: [
            { text: "⚠️ Предупредить Машу напрямую", goto: "loop_warn_masha" },
            { text: "💬 Отвлечь учителя на улице вечером", goto: "loop_distract_teacher" },
            { text: "🪤 Засада у гаражей ночью", goto: "loop_ambush_garages" }
        ]
    },

    // Ветка: Предупредить Машу
    {
        label: "loop_warn_masha",
        background: "class_sunset",
        characters: [
            { name: "dasha", sprite: "neutral", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Подходим к Маше: 'Эй, не ходи к шкафу, это ловушка'."
    },
    {
        speaker: null,
        text: "Маша пугается, убегает — но петля сбрасывается раньше. Плюс: узнали, что она боится 'шепчущего шкафа'. Минус: учитель замечает вас."
    },
    {
        characters: [
            { name: "katya", sprite: "angry", position: "center" }
        ],
        speaker: "Катя",
        text: "Сука, она как белка в лесу — шмыг и нет!",
        goto: "loop_reset"
    },

    // Ветка: Отвлечь учителя
    {
        label: "loop_distract_teacher",
        background: "school_night",
        characters: [
            { name: "diana", sprite: "happy", position: "center" }
        ],
        speaker: "Диана",
        text: "Я отвлеку — экономистка в деле, переговоры как тендер."
    },
    {
        speaker: null,
        text: "Диана флиртует с учителем, Катя подслушивает. Выясняется: он прячет Машу в шкафе, чтобы 'спасти от петли'. Твист — он из будущего? Петля держится, но Маша всё равно пропадает."
    },
    {
        speaker: "Диана",
        text: "Кринж, он думал, я из Дубая — 'экзотическая'.",
        goto: "loop_reset"
    },

    // Ветка: Засада у гаражей
    {
        label: "loop_ambush_garages",
        background: "garazh_night",
        characters: [
            { name: "polina", sprite: "thinking", position: "left" },
            { name: "liza", sprite: "neutral", position: "right" }
        ],
        speaker: "Полина",
        text: "Засада: логично, как уравнение. Я рассчитаю."
    },
    {
        speaker: "Лиза",
        text: "Да, но тихо, как с бейбиком."
    },
    {
        speaker: null,
        text: "Они ставят ловушку — сеть из школьных шарфов. Ловят учителя, но он признаётся: 'Петля — проклятие школы, Маша ключ к выходу'. Выбор: отпустить или допросить жёстко.",
        choiceId: "ambush_choice",
        choices: [
            { text: "🚶 Отпустить и следовать за ним", goto: "ambush_follow" },
            { text: "💢 Допросить (риск слома петли)", goto: "ambush_interrogate" }
        ]
    },

    {
        label: "ambush_follow",
        speaker: null,
        text: "Он ведёт к шкафу — Маша внутри, живая. Петля слабеет!"
    },
    {
        characters: [
            { name: "dasha", sprite: "happy", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Бля, прорыв!",
        goto: "loop_reset"
    },

    {
        label: "ambush_interrogate",
        speaker: null,
        text: "Он ломается, но петля сбрасывается — потеряли инфу.",
        goto: "loop_reset"
    },

    // ===== ФИНАЛЬНАЯ ИТЕРАЦИЯ ПЕТЛИ =====
    {
        label: "loop_reset",
        background: "class_day",
        characters: [
            { name: "dasha", sprite: "sad", position: "center" },
            { name: "veronika", sprite: "thinking", position: "left" },
            { name: "katya", sprite: "happy", position: "right" }
        ],
        speaker: null,
        text: "Итерация три — финал петли. Девушки снова в классе днём, с полной картиной: шкаф шепчет, учитель 'спасает' Машу от петли, гаражи — точка похищения. Комбо: предупредим Машу через учителя, отвлечём в гаражах, используем шкаф как выход."
    },
    {
        speaker: "Даша Волга",
        text: "Клуб, слушайте план: Вероника — историк, ты говоришь с учителем, скажи про артефакт. Катя, отвлекай на улице. Диана, оцени риски в гаражах. Полина, логика засады. Лиза, успокой Машу. Stray Kids в голове — не облажаемся, бля."
    },
    {
        characters: [
            { name: "veronika", sprite: "thinking", position: "center" }
        ],
        speaker: "Вероника",
        text: "Ок, как на раскопках: бабушкин шкаф — ключ. Учитель из петли, он знает фольклор Урала. Идём."
    },
    {
        characters: [
            { name: "katya", sprite: "happy", position: "center" }
        ],
        speaker: "Катя",
        text: "Белка в деле! Отвлеку как Жукова на концерте — флирт и таможенный контроль взглядов. Мой бойфренд гордился бы."
    },
    {
        characters: [
            { name: "diana", sprite: "happy", position: "left" },
            { name: "polina", sprite: "neutral", position: "right" }
        ],
        speaker: "Диана",
        text: "Ха, петля как тендер в Дубае — бесконечные правки. Я рассчитаю: профит спасения Маши 100%. Кринж, если облажаем, но мой гей-друг сказал бы: 'Time-loop — ваша терапия!'"
    },
    {
        speaker: "Полина",
        text: "Матан петли: комбо переменных = решение. Как в дораме с корейцами — финальный твист. В лагере вожатой научилась: команда решает."
    },
    {
        characters: [
            { name: "liza", sprite: "happy", position: "center" }
        ],
        speaker: "Лиза",
        text: "Да, девки. С Васей петли — норма, но здесь ставки выше. English for luck: 'Break the loop!'"
    },

    // Финальная итерация: Комбо действий
    {
        label: "final_combo",
        background: "class_sunset",
        characters: [
            { name: "veronika", sprite: "thinking", position: "center" }
        ],
        speaker: null,
        text: "Они подходят к учителю в классе на закате. Вероника объясняет про шкаф — он кивает: 'Я в петле 10 лет, Маша — якорь. Спасите её в гаражах, используйте ключ от бабушки'."
    },
    {
        speaker: "Вероника",
        text: "Бля, он союзник! Ключ — в моём кармане, из настоящего."
    },
    {
        background: "school_night",
        characters: [
            { name: "katya", sprite: "happy", position: "center" }
        ],
        speaker: null,
        text: "Катя отвлекает подозрительных типов на улице, пока другие крадутся к гаражам."
    },
    {
        speaker: "Катя",
        text: "Эй, парни, видели Сергея Жукова? Расскажу, как я его на расстоянии вытянутой руки... Ха, сработало!"
    },
    {
        background: "garazh_night",
        characters: [
            { name: "dasha", sprite: "neutral", position: "center" },
            { name: "diana", sprite: "happy", position: "left" },
            { name: "polina", sprite: "thinking", position: "right" }
        ],
        speaker: null,
        text: "В гаражах — засада. Диана и Полина ставят ловушку, Лиза успокаивает Машу, Даша открывает шкаф ключом. Учитель помогает: 'Петля рвётся, если все вместе войдёте'."
    },
    {
        speaker: "Даша Волга",
        text: "Все в шкаф! Маша, с нами — это тест на дружбу.",
        choiceId: "final_choice",
        choices: [
            { text: "🤝 Войти всем вместе, доверившись учителю", goto: "ending_trust" },
            { text: "⚠️ Сначала проверить шкаф одной (риск)", goto: "ending_risk" },
            { text: "🏃 Отказаться и бежать с Машей на улицу", goto: "ending_escape" }
        ]
    },

    // ===== ХОРОШАЯ КОНЦОВКА =====
    {
        label: "ending_trust",
        background: "black",
        transition: "flash",
        characters: [],
        speaker: null,
        text: "Они входят вместе. Вихрь — и петля рвётся. Просыпаются в настоящем, в квартире Вероники. Маша с ними: 'Спасибо, клуб. Шкаф был тестом бабушки — сплотить одиноких сердец. Похищение — иллюзия, чтобы вы нашли друг друга заново'."
    },
    {
        background: "class_day",
        characters: [
            { name: "dasha", sprite: "happy", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Бля, прикол века. Мы спасли не только Машу, но и наш клуб."
    },
    {
        characters: [
            { name: "veronika", sprite: "happy", position: "center" }
        ],
        speaker: "Вероника",
        text: "История закрыта. Бабушка хитрая сука была.",
        goto: "good_ending"
    },

    // ===== ГОРЬКО-СЛАДКАЯ КОНЦОВКА =====
    {
        label: "ending_risk",
        background: "garazh_night",
        characters: [
            { name: "dasha", sprite: "sad", position: "center" }
        ],
        speaker: "Даша Волга",
        text: "Я проверю первой."
    },
    {
        speaker: null,
        text: "Даша входит — петля слабеет, но Маша пропадает навсегда. Сброс, но частичный: возвращаются в настоящее без Маши. Тайна раскрыта, но с потерей."
    },
    {
        characters: [
            { name: "diana", sprite: "sad", position: "center" }
        ],
        speaker: "Диана",
        text: "Кринж-эндинг. Экономика потерь — минус одна подруга.",
        goto: "bittersweet_ending"
    },

    // ===== ПЛОХАЯ КОНЦОВКА =====
    {
        label: "ending_escape",
        background: "school_night",
        characters: [
            { name: "polina", sprite: "angry", position: "center" }
        ],
        speaker: null,
        text: "Бегут на улицу, но петля зацикливается. Учитель исчезает, Маша спасена, но они застряли в прошлом навсегда."
    },
    {
        speaker: "Полина",
        text: "Матан ошибся — бесконечный цикл.",
        goto: "bad_ending"
    },

    // ===== ФИНАЛЫ =====
    {
        label: "good_ending",
        background: "black",
        music: "ending_theme",
        characters: [],
        speaker: null,
        text: "В настоящем: клуб сильнее. Они решают встретиться в реале — в Екб, Нижнем, Дубае, Сургуте, Лысьве, Ханты. Тайна похищения решена, шкаф уничтожен."
    },
    {
        background: "class_day",
        characters: [
            { name: "dasha", sprite: "happy", position: "center" },
            { name: "veronika", sprite: "happy", position: "left" },
            { name: "katya", sprite: "happy", position: "right" }
        ],
        speaker: "Даша Волга",
        text: "Клуб одиноких сердец forever. Шохзод, твоя игра удалась."
    },
    {
        speaker: null,
        text: "🎉 ХОРОШАЯ КОНЦОВКА: Маша спасена, клуб воссоединён! Спасибо за игру! 🎮❤️",
        goto: "END"
    },

    {
        label: "bittersweet_ending",
        background: "class_night",
        music: "sad_theme",
        characters: [
            { name: "dasha", sprite: "sad", position: "center" }
        ],
        speaker: null,
        text: "Без Маши, но с уроком. Клуб продолжается онлайн, храня память о потерянной подруге."
    },
    {
        speaker: null,
        text: "😢 ГОРЬКО-СЛАДКАЯ КОНЦОВКА: Тайна раскрыта, но ценой потери. Попробуйте другой выбор!",
        goto: "END"
    },

    {
        label: "bad_ending",
        background: "class_night",
        music: "mysterious_theme",
        characters: [
            { name: "polina", sprite: "neutral", position: "left" },
            { name: "liza", sprite: "sad", position: "right" }
        ],
        speaker: null,
        text: "Застряли в петле навсегда. Школьные годы без конца..."
    },
    {
        speaker: null,
        text: "💀 ПЛОХАЯ КОНЦОВКА: Бесконечный цикл. Game Over — перезапустите для другого финала!",
        goto: "END"
    }
];

/**
 * Фоны
 */
const BACKGROUNDS = {
    black: {
        file: "class_night.jpg",
        description: "Тьма"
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
    school: {
        file: "school_day.png",
        description: "Школа"
    },
    school_night: {
        file: "school_night.jpg",
        description: "Школа ночью"
    },
    first_scene: {
        file: "first_scene.png",
        description: "Первая сцена"
    },
    black: {
        file: "black.png",
        description: "Первая сцена"
    },
    shkaf: {
        file: "shkaf.png",
        description: "Шкаф"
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
