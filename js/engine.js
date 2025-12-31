/**
 * ДВИЖОК ВИЗУАЛЬНОЙ НОВЕЛЛЫ "КЛУБ ОДИНОКИХ СЕРДЕЦ"
 * Версия 1.1 - Улучшенная
 * 
 * Изменения v1.1:
 * - История выборов с влиянием на сюжет
 * - Подсветка говорящего персонажа
 * - Лог диалогов (история)
 * - Предзагрузка изображений
 * - Множественные слоты сохранений (3 слота)
 * - Полноэкранный режим
 * - Уведомления
 */

class NovelEngine {
    constructor() {
        // Состояние игры
        this.currentIndex = 0;      // Текущий индекс строки в сцене
        this.currentLabel = null;   // Текущая активная метка (сцена)
        this.isTyping = false;      // Флаг анимации печати текста
        this.isAutoMode = false;    // Флаг автоматического режима прохождения
        this.isSkipMode = false;    // Флаг режима быстрой перемотки
        this.isEnding = false;      // Флаг завершения игрового процесса
        this.gameStarted = false;   // Флаг запуска игры из меню
        this.currentSpeaker = null; // Текущий активный персонаж

        // История выборов - сохраняется между сессиями
        this.choiceHistory = {};    // Объект с историей принятых решений

        // Лог диалогов текущей сессии
        this.dialogueLog = [];

        // История сцен для кнопки "Назад"
        this.sceneHistory = [];

        // Настройки
        this.settings = {
            textSpeed: 50,
            autoDelay: 3000,
            musicVolume: 0.4,
            sfxVolume: 0.8
        };

        // Кэш изображений
        this.imageCache = {};
        this.preloadedImages = new Set();

        // Таймеры
        this.currentTypeInterval = null;
        this.currentFullText = '';
        this.autoTimeout = null;

        // Состояние карты и квеста с тапком
        this.isMapOpen = false;
        this.slipperLocation = null; // Локация где спрятан тапок
        this.visitedLocations = new Set(); // Посещённые локации
        this.hasFoundSlipper = false; // Нашёл ли игрок тапок
        this.mapReturnScene = null; // Сцена для возврата после карты

        // DOM элементы
        this.elements = {};

        // Инициализация
        this.init();
    }

    /**
     * Инициализация движка
     */
    init() {
        this.cacheElements();
        this.bindEvents();
        this.loadSettings();
        this.loadChoiceHistory();
        this.checkSaveExists();
        this.preloadAssets();
        this.playMenuMusic();
        this.initMapHandlers();
    }

    /**
     * Проигрывание музыки главного меню
     */
    playMenuMusic() {
        if (this.elements.bgmPlayer && MUSIC.main_theme) {
            this.elements.bgmPlayer.src = `assets/music/${MUSIC.main_theme.file}`;
            this.elements.bgmPlayer.volume = this.settings.musicVolume;
            this.elements.bgmPlayer.loop = true;

            const playPromise = this.elements.bgmPlayer.play();
            if (playPromise) {
                playPromise.catch(() => {
                    // Автовоспроизведение заблокировано — запустим по первому клику
                    const startMusic = () => {
                        this.elements.bgmPlayer.play();
                        document.removeEventListener('click', startMusic);
                        document.removeEventListener('keydown', startMusic);
                    };
                    document.addEventListener('click', startMusic, { once: true });
                    document.addEventListener('keydown', startMusic, { once: true });
                });
            }

            if (this.elements.musicName) {
                this.elements.musicName.textContent = MUSIC.main_theme.name;
            }
        }
    }

    /**
     * Кэширование DOM элементов
     */
    cacheElements() {
        this.elements = {
            // Экраны
            mainMenu: document.getElementById('main-menu'),
            gameScreen: document.getElementById('game-screen'),
            settingsScreen: document.getElementById('settings-screen'),
            logScreen: document.getElementById('log-screen'),
            saveScreen: document.getElementById('save-screen'),
            galleryScreen: document.getElementById('gallery-screen'),
            creditsScreen: document.getElementById('credits-screen'),

            // Кнопки меню
            btnNewGame: document.getElementById('btn-new-game'),
            btnContinue: document.getElementById('btn-continue'),
            btnSettings: document.getElementById('btn-settings'),
            btnGallery: document.getElementById('btn-gallery'),
            btnSettingsBack: document.getElementById('btn-settings-back'),

            // Игровые элементы
            backgroundLayer: document.getElementById('background-layer'),
            charLeft: document.getElementById('char-left'),
            charCenter: document.getElementById('char-center'),
            charRight: document.getElementById('char-right'),
            dialogueBox: document.getElementById('dialogue-box'),
            speakerName: document.getElementById('speaker-name'),
            dialogueText: document.getElementById('dialogue-text'),
            clickIndicator: document.getElementById('click-indicator'),
            choicesPanel: document.getElementById('choices-panel'),

            // UI кнопки
            btnBack: document.getElementById('btn-back'),
            btnSave: document.getElementById('btn-save'),
            btnLoad: document.getElementById('btn-load'),
            btnLog: document.getElementById('btn-log'),
            btnAuto: document.getElementById('btn-auto'),
            btnSkip: document.getElementById('btn-skip'),
            btnFullscreen: document.getElementById('btn-fullscreen'),
            btnGameSettings: document.getElementById('btn-game-settings'),
            btnMenu: document.getElementById('btn-menu'),

            // Музыка
            bgmPlayer: document.getElementById('bgm-player'),
            musicName: document.getElementById('music-name'),

            // Настройки
            musicVolume: document.getElementById('music-volume'),
            sfxVolume: document.getElementById('sfx-volume'),
            textSpeed: document.getElementById('text-speed'),
            autoSpeed: document.getElementById('auto-speed'),

            // Лог
            logContent: document.getElementById('log-content'),
            btnLogBack: document.getElementById('btn-log-back'),

            // Сохранения
            saveSlots: document.getElementById('save-slots'),
            btnSaveBack: document.getElementById('btn-save-back'),

            // Уведомления
            notification: document.getElementById('notification')
        };
    }

    /**
     * Привязка событий
     */
    bindEvents() {
        // Меню
        this.elements.btnNewGame?.addEventListener('click', () => this.startNewGame());
        this.elements.btnContinue?.addEventListener('click', () => {
            if (this.gameStarted) {
                this.resumeGame();
            } else {
                this.showSaveScreen('load');
            }
        });
        this.elements.btnSettings?.addEventListener('click', () => this.showSettings());
        this.elements.btnGallery?.addEventListener('click', () => this.showGallery());
        this.elements.btnSettingsBack?.addEventListener('click', () => this.hideSettings());

        // Игровой процесс
        this.elements.dialogueBox?.addEventListener('click', () => this.handleClick());
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));

        // UI кнопки
        this.elements.btnBack?.addEventListener('click', () => this.goBack());
        this.elements.btnSave?.addEventListener('click', () => this.showSaveScreen('save'));
        this.elements.btnLoad?.addEventListener('click', () => this.showSaveScreen('load'));
        this.elements.btnLog?.addEventListener('click', () => this.showLog());
        this.elements.btnAuto?.addEventListener('click', () => this.toggleAutoMode());
        this.elements.btnSkip?.addEventListener('click', () => this.toggleSkipMode());
        this.elements.btnFullscreen?.addEventListener('click', () => this.toggleFullscreen());
        this.elements.btnGameSettings?.addEventListener('click', () => this.showSettings());
        this.elements.btnMenu?.addEventListener('click', () => this.returnToMenu());

        // Лог
        this.elements.btnLogBack?.addEventListener('click', () => this.hideLog());

        // Сохранения
        this.elements.btnSaveBack?.addEventListener('click', () => this.hideSaveScreen());

        // Настройки
        this.elements.musicVolume?.addEventListener('input', (e) => {
            this.settings.musicVolume = e.target.value / 100;
            this.elements.bgmPlayer.volume = this.settings.musicVolume;
            this.saveSettings();
        });

        this.elements.sfxVolume?.addEventListener('input', (e) => {
            this.settings.sfxVolume = e.target.value / 100;
            this.saveSettings();
        });

        this.elements.textSpeed?.addEventListener('input', (e) => {
            this.settings.textSpeed = 110 - (e.target.value * 10);
            this.saveSettings();
        });

        this.elements.autoSpeed?.addEventListener('input', (e) => {
            this.settings.autoDelay = e.target.value * 1000;
            this.saveSettings();
        });
    }

    /**
     * Предзагрузка изображений
     */
    preloadAssets() {
        // Предзагрузка первых сцен
        const firstScenes = SCRIPT.slice(0, 10);
        firstScenes.forEach(scene => {
            if (scene.background && BACKGROUNDS[scene.background]) {
                this.preloadImage(`assets/backgrounds/${BACKGROUNDS[scene.background].file}`);
            }
            if (scene.characters) {
                scene.characters.forEach(char => {
                    if (CHARACTERS[char.name]) {
                        const path = getCharacterSprite(char.name, char.sprite || 'neutral');
                        this.preloadImage(path);
                    }
                });
            }
        });
    }

    /**
     * Предзагрузка одного изображения
     */
    preloadImage(src) {
        if (this.preloadedImages.has(src)) return;

        const img = new Image();
        img.src = src;
        img.onload = () => {
            this.imageCache[src] = img;
            this.preloadedImages.add(src);
        };
    }

    /**
     * Показать уведомление
     */
    showNotification(message, duration = 2000) {
        if (!this.elements.notification) return;

        this.elements.notification.textContent = message;
        this.elements.notification.classList.add('show');

        setTimeout(() => {
            this.elements.notification.classList.remove('show');
        }, duration);
    }

    /**
     * Воспроизвести звуковой эффект
     */
    playSFX(sfxId) {
        if (typeof SFX === 'undefined' || !SFX[sfxId]) return;

        const sfx = SFX[sfxId];
        const audio = new Audio(`assets/sfx/${sfx.file}`);
        audio.volume = this.settings.sfxVolume;
        audio.play().catch(e => {
            // Игнорируем ошибки воспроизведения (файл не найден и т.д.)
            console.log(`SFX ${sfxId} не загружен: ${sfx.file}`);
        });
    }

    /**
     * Применить анимацию перехода
     */
    applyTransition(element, transitionType = 'fade') {
        if (!element) return;

        // Убираем предыдущие классы анимаций
        element.classList.remove(
            'transition-fade',
            'transition-dissolve',
            'transition-slide-left',
            'transition-slide-right',
            'transition-flash'
        );

        // Форсируем reflow для перезапуска анимации
        void element.offsetWidth;

        // Добавляем новый класс
        const classMap = {
            'fade': 'transition-fade',
            'dissolve': 'transition-dissolve',
            'slideLeft': 'transition-slide-left',
            'slideRight': 'transition-slide-right',
            'flash': 'transition-flash'
        };

        const className = classMap[transitionType] || 'transition-fade';
        element.classList.add(className);

        // Воспроизводим звук перехода
        this.playSFX('transition');
    }

    /**
     * Переключение экранов
     */
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const screen = document.getElementById(screenId);
        if (screen) screen.classList.add('active');
    }

    /**
     * Начать новую игру
     */
    startNewGame() {
        this.currentIndex = 0;
        this.currentLabel = "start";
        this.gameStarted = true;
        this.dialogueLog = [];
        this.showScreen('game-screen');
        this.processScene();
    }

    /**
     * Обработка текущей сцены
     */
    processScene() {
        if (this.currentIndex >= SCRIPT.length) {
            this.endGame();
            return;
        }

        const scene = SCRIPT[this.currentIndex];

        // Сохраняем в историю (если не пустая сцена и есть текст)
        if (scene.text && this.sceneHistory[this.sceneHistory.length - 1] !== this.currentIndex) {
            this.sceneHistory.push(this.currentIndex);
            // Ограничиваем размер истории
            if (this.sceneHistory.length > 50) {
                this.sceneHistory.shift();
            }
        }

        // Проверка на конец
        if (scene.goto === "END") {
            this.endGame();
            return;
        }

        // Безусловный переход
        if (scene.goto && scene.goto !== "END" && !scene.text) {
            this.gotoLabel(scene.goto);
            return;
        }

        // Проверка условий (на основе истории выборов)
        if (scene.condition && !this.checkCondition(scene.condition)) {
            this.currentIndex++;
            this.processScene();
            return;
        }

        // Обновление метки
        if (scene.label) {
            this.currentLabel = scene.label;
        }

        // Смена фона с анимацией перехода
        if (scene.background) {
            this.changeBackground(scene.background);
            // Применяем анимацию перехода если указана
            if (scene.transition) {
                this.applyTransition(this.elements.backgroundLayer, scene.transition);
            }
        }

        // Смена музыки
        if (scene.music !== undefined) {
            this.changeMusic(scene.music);
        }

        // Обновление персонажей (только если явно указаны)
        if (scene.characters !== undefined) {
            this.updateCharacters(scene.characters, scene.speaker);
        } else {
            // Только обновляем подсветку говорящего для текущих персонажей
            this.updateSpeakerHighlight(scene.speaker);
        }

        // Отображение текста
        if (scene.speaker !== undefined) {
            this.setSpeaker(scene.speaker);
        }

        if (scene.text) {
            // Добавить в лог
            this.addToLog(scene.speaker, scene.text);

            this.typeText(scene.text, () => {
                // Если есть выборы, показать их
                if (scene.choices && scene.choices.length > 0) {
                    this.showChoices(scene.choices);
                } else if (scene.goto === "END") {
                    // Для END не делаем авто-переход, ждём клика
                    this.isEnding = true;
                } else if (scene.goto) {
                    setTimeout(() => this.gotoLabel(scene.goto), 500);
                }
            });
        }

        // Предзагрузка следующих сцен
        this.preloadNextScenes();

        // Обработка специальных действий
        if (scene.action === 'startSlipperQuest') {
            this.startSlipperQuest();
        }

        // Показ карты если указано — блокируем дальнейшее продвижение сценария
        if (scene.showMap) {
            this.isWaitingForMap = true;
            setTimeout(() => {
                this.showMap(scene.showMap);
            }, 1500);
        }
    }

    /**
     * Предзагрузка следующих сцен
     */
    preloadNextScenes() {
        const nextScenes = SCRIPT.slice(this.currentIndex + 1, this.currentIndex + 5);
        nextScenes.forEach(scene => {
            if (scene.background && BACKGROUNDS[scene.background]) {
                this.preloadImage(`assets/backgrounds/${BACKGROUNDS[scene.background].file}`);
            }
            if (scene.characters) {
                scene.characters.forEach(char => {
                    if (CHARACTERS[char.name]) {
                        const path = getCharacterSprite(char.name, char.sprite || 'neutral');
                        this.preloadImage(path);
                    }
                });
            }
        });
    }

    /**
     * Возврат к предыдущей сцене
     */
    goBack() {
        // Убираем текущую сцену из истории
        this.sceneHistory.pop();

        // Получаем предыдущий индекс
        const previousIndex = this.sceneHistory[this.sceneHistory.length - 1];

        if (previousIndex === undefined || previousIndex < 0) {
            this.showNotification('Это начало игры');
            return;
        }

        // Останавливаем текущие анимации
        if (this.isTyping) {
            this.finishTyping();
        }
        this.isAutoMode = false;
        this.isSkipMode = false;

        // Скрываем выборы
        this.elements.choicesPanel.classList.remove('active');
        this.elements.choicesPanel.innerHTML = '';

        // Переходим к предыдущей сцене
        this.currentIndex = previousIndex;

        // Найти и восстановить фон из предыдущих сцен
        this.restoreBackgroundFromHistory(previousIndex);

        this.renderSceneImmediate();

        this.showNotification('← Назад');
    }

    /**
     * Восстановить фон из истории сцен
     */
    restoreBackgroundFromHistory(targetIndex) {
        // Ищем последнюю сцену с фоном до текущего индекса
        for (let i = targetIndex; i >= 0; i--) {
            const scene = SCRIPT[i];
            if (scene && scene.background) {
                this.changeBackground(scene.background);
                return;
            }
        }
    }

    /**
     * Мгновенный рендер сцены (без анимации текста)
     */
    renderSceneImmediate() {
        const scene = SCRIPT[this.currentIndex];

        // Обновление метки
        if (scene.label) {
            this.currentLabel = scene.label;
        }

        // Смена фона
        if (scene.background) {
            this.changeBackground(scene.background);
        }

        // Смена музыки
        if (scene.music !== undefined) {
            this.changeMusic(scene.music);
        }

        // Обновление персонажей (только если явно указаны)
        if (scene.characters !== undefined) {
            this.updateCharacters(scene.characters, scene.speaker);
        } else {
            this.updateSpeakerHighlight(scene.speaker);
        }

        // Спикер
        if (scene.speaker !== undefined) {
            this.setSpeaker(scene.speaker);
        }

        // Текст без анимации
        if (scene.text) {
            this.elements.dialogueText.textContent = scene.text;
            this.currentFullText = scene.text;
            this.isTyping = false;
            this.elements.clickIndicator.style.display = 'inline';
        }
    }

    /**
     * Проверка условия на основе истории выборов
     */
    checkCondition(condition) {
        // Формат: { choice: "choice_id", value: "selected_option" }
        // Или: { flag: "flag_name" }
        if (condition.choice) {
            return this.choiceHistory[condition.choice] === condition.value;
        }
        if (condition.flag) {
            return !!this.choiceHistory[condition.flag];
        }
        return true;
    }

    /**
     * Добавить в лог диалогов
     */
    addToLog(speaker, text) {
        this.dialogueLog.push({
            speaker: speaker || 'Рассказчик',
            text: text,
            timestamp: Date.now()
        });

        // Ограничить размер лога
        if (this.dialogueLog.length > 100) {
            this.dialogueLog.shift();
        }
    }

    /**
     * Показать лог диалогов
     */
    showLog() {
        if (!this.elements.logContent || !this.elements.logScreen) return;

        this.elements.logContent.innerHTML = '';

        this.dialogueLog.forEach(entry => {
            const div = document.createElement('div');
            div.className = 'log-entry';
            div.innerHTML = `
                <div class="log-speaker">${entry.speaker}</div>
                <div class="log-text">${entry.text}</div>
            `;
            this.elements.logContent.appendChild(div);
        });

        // Прокрутить вниз
        this.elements.logContent.scrollTop = this.elements.logContent.scrollHeight;

        this.elements.logScreen.classList.add('active');
    }

    /**
     * Скрыть лог
     */
    hideLog() {
        this.elements.logScreen?.classList.remove('active');
    }

    /**
     * Показать экран сохранений
     */
    showSaveScreen(mode) {
        if (!this.elements.saveSlots || !this.elements.saveScreen) return;

        this.saveMode = mode;
        this.elements.saveSlots.innerHTML = '';

        for (let i = 1; i <= 3; i++) {
            const saveData = localStorage.getItem(`novel_save_${i}`);
            const slot = document.createElement('div');
            slot.className = 'save-slot';

            if (saveData) {
                const data = JSON.parse(saveData);
                const date = new Date(data.timestamp);
                slot.innerHTML = `
                    <div class="slot-number">Слот ${i}</div>
                    <div class="slot-info">
                        <div class="slot-scene">${data.label || 'Начало'}</div>
                        <div class="slot-date">${date.toLocaleDateString('ru-RU')} ${date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</div>
                    </div>
                    ${mode === 'save' ? '<button class="slot-delete" data-slot="' + i + '">✕</button>' : ''}
                `;
            } else {
                slot.innerHTML = `
                    <div class="slot-number">Слот ${i}</div>
                    <div class="slot-info">
                        <div class="slot-empty">Пусто</div>
                    </div>
                `;
            }

            slot.addEventListener('click', (e) => {
                if (e.target.classList.contains('slot-delete')) {
                    this.deleteSave(i);
                    return;
                }

                if (mode === 'save') {
                    this.saveToSlot(i);
                } else if (saveData) {
                    this.loadFromSlot(i);
                }
            });

            this.elements.saveSlots.appendChild(slot);
        }

        this.elements.saveScreen.classList.add('active');
    }

    /**
     * Скрыть экран сохранений
     */
    hideSaveScreen() {
        this.elements.saveScreen?.classList.remove('active');
    }

    /**
     * Сохранить в слот
     */
    saveToSlot(slotNum) {
        const saveData = {
            index: this.currentIndex,
            label: this.currentLabel,
            choiceHistory: this.choiceHistory,
            timestamp: Date.now()
        };

        localStorage.setItem(`novel_save_${slotNum}`, JSON.stringify(saveData));
        this.showNotification(`Сохранено в слот ${slotNum}`);
        this.hideSaveScreen();
        this.checkSaveExists();
    }

    /**
     * Загрузить из слота
     */
    loadFromSlot(slotNum) {
        const saveData = localStorage.getItem(`novel_save_${slotNum}`);
        if (saveData) {
            const data = JSON.parse(saveData);
            this.currentIndex = data.index;
            this.currentLabel = data.label;
            this.choiceHistory = data.choiceHistory || {};
            this.gameStarted = true;
            this.dialogueLog = [];
            this.hideSaveScreen();
            this.showScreen('game-screen');
            this.processScene();
            this.showNotification(`Загружено из слота ${slotNum}`);
        }
    }

    /**
     * Удалить сохранение
     */
    deleteSave(slotNum) {
        localStorage.removeItem(`novel_save_${slotNum}`);
        this.showSaveScreen(this.saveMode);
        this.checkSaveExists();
    }

    /**
     * Смена фона
     */
    changeBackground(bgId) {
        const bg = BACKGROUNDS[bgId];
        if (bg) {
            const path = `assets/backgrounds/${bg.file}`;
            this.elements.backgroundLayer.style.opacity = '0';
            setTimeout(() => {
                this.elements.backgroundLayer.style.backgroundColor = 'transparent';
                this.elements.backgroundLayer.style.backgroundImage = `url('${path}')`;
                this.elements.backgroundLayer.style.opacity = '1';
            }, 300);
        }
    }

    /**
     * Смена музыки
     */
    changeMusic(musicId) {
        if (musicId === null) {
            this.elements.bgmPlayer.pause();
            this.elements.musicName.textContent = "Нет музыки";
            return;
        }

        const music = MUSIC[musicId];
        if (music) {
            const path = `assets/music/${music.file}`;

            // Не перезапускать ту же музыку
            if (this.elements.bgmPlayer.src.endsWith(music.file)) return;

            this.elements.bgmPlayer.src = path;
            this.elements.bgmPlayer.volume = this.settings.musicVolume;
            this.elements.bgmPlayer.play().catch(() => {
                console.log("Музыка будет воспроизведена после взаимодействия");
            });
            this.elements.musicName.textContent = music.name;
        }
    }

    /**
     * Обновление персонажей на экране с подсветкой говорящего
     */
    updateCharacters(characters, currentSpeaker) {
        const slots = {
            left: this.elements.charLeft,
            center: this.elements.charCenter,
            right: this.elements.charRight
        };

        // Очистка слотов
        Object.values(slots).forEach(slot => {
            slot.innerHTML = '';
        });

        // Определить ID говорящего персонажа
        let speakerId = null;
        if (currentSpeaker) {
            speakerId = Object.keys(CHARACTERS).find(
                id => CHARACTERS[id].name === currentSpeaker
            );
        }

        // Добавление персонажей
        characters.forEach(char => {
            const slot = slots[char.position];
            if (slot && CHARACTERS[char.name]) {
                const img = document.createElement('img');
                img.src = getCharacterSprite(char.name, char.sprite || 'neutral');
                img.alt = getCharacterName(char.name);
                img.classList.add('character-enter');

                // Подсветка говорящего / затемнение остальных
                if (speakerId) {
                    if (char.name === speakerId) {
                        img.classList.add('speaking');
                    } else {
                        img.classList.add('dimmed');
                    }
                }

                img.onerror = () => {
                    console.warn(`Изображение не найдено: ${img.src}`);
                    img.style.display = 'none';
                };

                slot.appendChild(img);
            }
        });
    }

    /**
     * Обновление подсветки говорящего (без перезагрузки персонажей)
     */
    updateSpeakerHighlight(currentSpeaker) {
        const slots = [this.elements.charLeft, this.elements.charCenter, this.elements.charRight];

        // Определить ID говорящего персонажа
        let speakerId = null;
        if (currentSpeaker) {
            speakerId = Object.keys(CHARACTERS).find(
                id => CHARACTERS[id].name === currentSpeaker
            );
        }

        slots.forEach(slot => {
            const img = slot.querySelector('img');
            if (img) {
                // Убираем предыдущие классы
                img.classList.remove('speaking', 'dimmed');

                if (speakerId) {
                    // Проверяем alt текст для определения персонажа
                    const charName = img.alt;
                    const imgCharId = Object.keys(CHARACTERS).find(
                        id => CHARACTERS[id].name === charName
                    );

                    if (imgCharId === speakerId) {
                        img.classList.add('speaking');
                    } else {
                        img.classList.add('dimmed');
                    }
                }
            }
        });
    }

    /**
     * Установка имени говорящего
     */
    setSpeaker(speaker) {
        this.currentSpeaker = speaker;

        if (speaker) {
            this.elements.speakerName.textContent = speaker;
            this.elements.speakerName.style.display = 'block';

            const charId = Object.keys(CHARACTERS).find(
                id => CHARACTERS[id].name === speaker
            );
            if (charId) {
                this.elements.speakerName.style.color = getCharacterColor(charId);
            } else {
                this.elements.speakerName.style.color = '#ff6b9d';
            }
        } else {
            this.elements.speakerName.style.display = 'none';
        }
    }

    /**
     * Печать текста с эффектом
     */
    typeText(text, onComplete) {
        this.isTyping = true;
        this.elements.clickIndicator.style.display = 'none';
        this.elements.dialogueText.textContent = '';

        let index = 0;
        const fullText = text;

        const typeInterval = setInterval(() => {
            if (index < fullText.length) {
                this.elements.dialogueText.textContent += fullText[index];
                index++;
            } else {
                clearInterval(typeInterval);
                this.isTyping = false;
                this.elements.clickIndicator.style.display = 'block';

                if (onComplete) onComplete();

                // Авто-режим
                if (this.isAutoMode && !this.hasChoices()) {
                    this.autoTimeout = setTimeout(() => {
                        if (this.isAutoMode && !this.hasChoices()) {
                            this.advance();
                        }
                    }, this.settings.autoDelay);
                }
            }
        }, this.settings.textSpeed);

        this.currentTypeInterval = typeInterval;
        this.currentFullText = fullText;
    }

    /**
     * Быстрое завершение печати
     */
    finishTyping() {
        if (this.currentTypeInterval) {
            clearInterval(this.currentTypeInterval);
            this.elements.dialogueText.textContent = this.currentFullText;
            this.isTyping = false;
            this.elements.clickIndicator.style.display = 'block';

            const scene = SCRIPT[this.currentIndex];
            if (scene && scene.choices && scene.choices.length > 0) {
                this.showChoices(scene.choices);
            }
        }
    }

    /**
     * Показать варианты выбора
     */
    showChoices(choices) {
        this.elements.choicesPanel.innerHTML = '';
        this.elements.choicesPanel.classList.remove('hidden');
        this.elements.clickIndicator.style.display = 'none';

        // Получить ID текущего выбора (если указан в сцене)
        const scene = SCRIPT[this.currentIndex];
        const choiceId = scene.choiceId || `choice_${this.currentIndex}`;

        choices.forEach((choice, index) => {
            // Проверить условие выбора
            if (choice.condition && !this.checkCondition(choice.condition)) {
                return;
            }

            const btn = document.createElement('button');
            btn.className = 'choice-btn';
            btn.textContent = choice.text;

            btn.addEventListener('click', () => {
                // Сохранить выбор в историю
                this.choiceHistory[choiceId] = choice.text;
                if (choice.setFlag) {
                    this.choiceHistory[choice.setFlag] = true;
                }
                this.saveChoiceHistory();

                this.selectChoice(choice);
            });

            btn.style.opacity = '0';
            btn.style.transform = 'translateY(20px)';
            this.elements.choicesPanel.appendChild(btn);

            setTimeout(() => {
                btn.style.transition = 'all 0.3s ease';
                btn.style.opacity = '1';
                btn.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    /**
     * Выбор варианта
     */
    selectChoice(choice) {
        this.playSFX('choice');
        this.elements.choicesPanel.classList.add('hidden');

        if (choice.goto) {
            this.gotoLabel(choice.goto);
        } else {
            this.advance();
        }
    }

    /**
     * Переход к метке
     */
    gotoLabel(label) {
        if (label === "END") {
            this.endGame();
            return;
        }

        const index = SCRIPT.findIndex(scene => scene.label === label);
        if (index !== -1) {
            this.currentIndex = index;
            this.processScene();
        } else {
            console.error(`Метка "${label}" не найдена`);
            this.advance();
        }
    }

    /**
     * Проверка наличия активных выборов
     */
    hasChoices() {
        return !this.elements.choicesPanel.classList.contains('hidden');
    }

    /**
     * Переход к следующей сцене
     */
    advance() {
        if (this.hasChoices()) return;

        // Если это конец игры — завершаем
        if (this.isEnding) {
            this.isEnding = false;
            this.endGame();
            return;
        }

        // Проверяем есть ли goto в текущей сцене — если да, не переходим по индексу
        const currentScene = SCRIPT[this.currentIndex];
        if (currentScene && currentScene.goto) {
            // Вручную вызываем переход по goto
            this.gotoLabel(currentScene.goto);
            return;
        }

        // Очистить таймер авто-режима
        if (this.autoTimeout) {
            clearTimeout(this.autoTimeout);
            this.autoTimeout = null;
        }

        this.currentIndex++;
        this.processScene();

    }

    /**
     * Обработка клика
     */
    handleClick() {
        // Игнорируем клики когда открыта карта, исследуем локацию или ждём карту
        if (this.isMapOpen || this.isExploringLocation || this.isWaitingForMap) return;

        if (this.isTyping) {
            this.finishTyping();
        } else if (!this.hasChoices()) {
            this.playSFX('click');
            this.advance();
        }
    }

    /**
     * Обработка нажатия клавиш
     */
    handleKeyPress(e) {
        // ESC в меню — вернуться в игру если она запущена
        if (e.code === 'Escape' && this.elements.mainMenu?.classList.contains('active')) {
            if (this.gameStarted) {
                this.resumeGame();
            }
            return;
        }

        if (!this.gameStarted) return;

        // Закрыть оверлеи
        if (e.code === 'Escape') {
            if (this.elements.logScreen?.classList.contains('active')) {
                this.hideLog();
                return;
            }
            if (this.elements.saveScreen?.classList.contains('active')) {
                this.hideSaveScreen();
                return;
            }
            if (this.elements.settingsScreen?.classList.contains('active')) {
                this.hideSettings();
                return;
            }
            this.returnToMenu();
            return;
        }

        // Игровые клавиши
        if (this.elements.logScreen?.classList.contains('active')) return;
        if (this.elements.saveScreen?.classList.contains('active')) return;

        switch (e.code) {
            case 'Space':
            case 'Enter':
                e.preventDefault();
                this.handleClick();
                break;
            case 'KeyL':
                this.showLog();
                break;
            case 'KeyS':
                this.showSaveScreen('save');
                break;
            case 'KeyA':
                this.toggleAutoMode();
                break;
            case 'KeyF':
                this.toggleFullscreen();
                break;
            case 'KeyB':
                this.goBack();
                break;
        }
    }

    /**
     * Авто-режим
     */
    toggleAutoMode() {
        this.isAutoMode = !this.isAutoMode;
        this.isSkipMode = false;

        this.elements.btnAuto?.classList.toggle('active', this.isAutoMode);
        this.elements.btnSkip?.classList.remove('active');

        if (this.isAutoMode) {
            this.showNotification('Авто-режим включён');
            if (!this.isTyping && !this.hasChoices()) {
                this.autoTimeout = setTimeout(() => this.advance(), this.settings.autoDelay);
            }
        } else {
            this.showNotification('Авто-режим выключен');
        }
    }

    /**
     * Режим пропуска
     */
    toggleSkipMode() {
        this.isSkipMode = !this.isSkipMode;
        this.isAutoMode = false;

        this.elements.btnSkip?.classList.toggle('active', this.isSkipMode);
        this.elements.btnAuto?.classList.remove('active');

        if (this.isSkipMode) {
            this.showNotification('Режим пропуска включён');
            this.skipLoop();
        } else {
            this.showNotification('Режим пропуска выключен');
        }
    }

    skipLoop() {
        if (!this.isSkipMode || this.hasChoices()) return;

        if (this.isTyping) {
            this.finishTyping();
        }
        this.advance();

        setTimeout(() => this.skipLoop(), 150);
    }

    /**
     * Полноэкранный режим
     */
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
            this.elements.btnFullscreen?.classList.add('active');
        } else {
            document.exitFullscreen();
            this.elements.btnFullscreen?.classList.remove('active');
        }
    }

    /**
     * Сохранение игры (быстрое в слот 1)
     */
    saveGame() {
        this.saveToSlot(1);
    }

    /**
     * Загрузка игры (быстрая из слота 1)
     */
    loadGame() {
        this.loadFromSlot(1);
    }

    /**
     * Проверка наличия сохранения
     */
    checkSaveExists() {
        let hasAnySave = false;
        for (let i = 1; i <= 3; i++) {
            if (localStorage.getItem(`novel_save_${i}`)) {
                hasAnySave = true;
                break;
            }
        }
        if (this.elements.btnContinue) {
            this.elements.btnContinue.disabled = !hasAnySave;
        }
    }

    /**
     * Сохранение истории выборов
     */
    saveChoiceHistory() {
        localStorage.setItem('novel_choices', JSON.stringify(this.choiceHistory));
    }

    /**
     * Загрузка истории выборов
     */
    loadChoiceHistory() {
        const saved = localStorage.getItem('novel_choices');
        if (saved) {
            this.choiceHistory = JSON.parse(saved);
        }
    }

    /**
     * Сохранение настроек
     */
    saveSettings() {
        localStorage.setItem('novel_settings', JSON.stringify(this.settings));
    }

    /**
     * Загрузка настроек
     */
    loadSettings() {
        const saved = localStorage.getItem('novel_settings');
        if (saved) {
            this.settings = { ...this.settings, ...JSON.parse(saved) };

            if (this.elements.musicVolume) {
                this.elements.musicVolume.value = this.settings.musicVolume * 100;
            }
            if (this.elements.sfxVolume) {
                this.elements.sfxVolume.value = (this.settings.sfxVolume || 0.8) * 100;
            }
            if (this.elements.textSpeed) {
                this.elements.textSpeed.value = (110 - this.settings.textSpeed) / 10;
            }
            if (this.elements.autoSpeed) {
                this.elements.autoSpeed.value = this.settings.autoDelay / 1000;
            }
        }
    }

    /**
     * Показать настройки
     */
    showSettings() {
        this.showScreen('settings-screen');
    }

    /**
     * Скрыть настройки
     */
    hideSettings() {
        if (this.gameStarted) {
            this.showScreen('game-screen');
        } else {
            this.showScreen('main-menu');
        }
    }

    /**
     * Показать галерею
     */
    showGallery() {
        this.showScreen('gallery-screen');
        this.populateGallery();
        this.initGalleryHandlers();
    }

    /**
     * Скрыть галерею
     */
    hideGallery() {
        this.showScreen('main-menu');
    }

    /**
     * Заполнить галерею персонажами и артами
     */
    populateGallery() {
        // Заполнить персонажей
        const charactersGrid = document.getElementById('characters-grid');
        if (charactersGrid) {
            charactersGrid.innerHTML = '';

            for (const [charId, charData] of Object.entries(CHARACTERS)) {
                // Для каждого спрайта персонажа
                charData.sprites.forEach(sprite => {
                    const card = document.createElement('div');
                    card.className = 'gallery-card';
                    card.innerHTML = `
                        <img src="${charData.basePath}${sprite}.png" alt="${charData.name}" onerror="this.style.display='none'">
                        <h4>${charData.name}</h4>
                        <p>${this.getSpriteDescription(sprite)}</p>
                    `;
                    card.addEventListener('click', () => {
                        this.showGalleryModal(
                            `${charData.basePath}${sprite}.png`,
                            `${charData.name} — ${this.getSpriteDescription(sprite)}`,
                            charData.description
                        );
                    });
                    charactersGrid.appendChild(card);
                });
            }
        }

        // Заполнить арты (фоны)
        const artsGrid = document.getElementById('arts-grid');
        if (artsGrid) {
            artsGrid.innerHTML = '';

            for (const [bgId, bgData] of Object.entries(BACKGROUNDS)) {
                const card = document.createElement('div');
                card.className = 'gallery-card';
                card.innerHTML = `
                    <img src="assets/backgrounds/${bgData.file}" alt="${bgData.description}" onerror="this.style.display='none'">
                    <h4>${bgData.description}</h4>
                    <p>Фон</p>
                `;
                card.addEventListener('click', () => {
                    this.showGalleryModal(
                        `assets/backgrounds/${bgData.file}`,
                        bgData.description,
                        `Локация: ${bgId}`
                    );
                });
                artsGrid.appendChild(card);
            }
        }
    }

    /**
     * Получить описание спрайта
     */
    getSpriteDescription(sprite) {
        const descriptions = {
            'neutral': 'Нейтральная',
            'happy': 'Радость',
            'sad': 'Грусть',
            'sad2': 'Грусть 2',
            'angry': 'Злость',
            'thinking': 'Задумчивость',
            'aggressive': 'Агрессия',
            'surprised': 'Удивление',
            'embarrassed': 'Смущение',
            'laughing': 'Смех'
        };
        return descriptions[sprite] || sprite;
    }

    /**
     * Показать модальное окно галереи
     */
    showGalleryModal(imageSrc, title, description) {
        const modal = document.getElementById('gallery-modal');
        const modalImage = document.getElementById('modal-image');
        const modalTitle = document.getElementById('modal-title');
        const modalDescription = document.getElementById('modal-description');

        if (modal && modalImage && modalTitle && modalDescription) {
            modalImage.src = imageSrc;
            modalTitle.textContent = title;
            modalDescription.textContent = description;
            modal.classList.remove('hidden');
        }
    }

    /**
     * Скрыть модальное окно галереи
     */
    hideGalleryModal() {
        const modal = document.getElementById('gallery-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    /**
     * Инициализация обработчиков галереи
     */
    initGalleryHandlers() {
        // Кнопка назад
        const btnBack = document.getElementById('btn-gallery-back');
        if (btnBack) {
            btnBack.onclick = () => this.hideGallery();
        }

        // Вкладки
        const tabs = document.querySelectorAll('.gallery-tab');
        tabs.forEach(tab => {
            tab.onclick = () => {
                // Убрать active со всех вкладок
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                // Переключить контент
                const tabId = tab.dataset.tab;
                document.querySelectorAll('.gallery-content').forEach(content => {
                    content.classList.remove('active');
                });
                document.getElementById(`gallery-${tabId}`)?.classList.add('active');
            };
        });

        // Закрытие модального окна
        const modalClose = document.getElementById('modal-close');
        if (modalClose) {
            modalClose.onclick = () => this.hideGalleryModal();
        }

        // Закрытие по клику на фон
        const modal = document.getElementById('gallery-modal');
        if (modal) {
            modal.onclick = (e) => {
                if (e.target === modal) {
                    this.hideGalleryModal();
                }
            };
        }
    }

    /**
     * Возврат в меню
     */
    returnToMenu() {
        this.isAutoMode = false;
        this.isSkipMode = false;
        this.elements.btnAuto?.classList.remove('active');
        this.elements.btnSkip?.classList.remove('active');

        // Очистить таймеры
        if (this.autoTimeout) {
            clearTimeout(this.autoTimeout);
            this.autoTimeout = null;
        }
        if (this.currentTypeInterval) {
            clearInterval(this.currentTypeInterval);
            this.currentTypeInterval = null;
        }

        this.showScreen('main-menu');

        // Запускаем музыку меню
        this.playMenuMusic();
    }

    /**
     * Продолжить игру (вернуться из меню)
     */
    resumeGame() {
        if (!this.gameStarted) return;

        this.showScreen('game-screen');

        // Возобновляем музыку если была
        if (this.elements.bgmPlayer && this.elements.bgmPlayer.src) {
            this.elements.bgmPlayer.play().catch(() => { });
        }

        this.showNotification('Игра продолжается');
    }

    /**
     * Конец игры — показать титры
     */
    endGame() {
        this.elements.speakerName.textContent = '';
        this.elements.dialogueText.textContent = 'Конец. Спасибо за игру! 💖';
        this.elements.clickIndicator.style.display = 'none';
        this.elements.choicesPanel.classList.add('hidden');

        setTimeout(() => {
            this.showCredits();
        }, 2000);
    }

    /**
     * Показать титры
     */
    showCredits() {
        this.showScreen('credits-screen');
        this.creditsCanSkip = false;
        this.creditsFinished = false;

        // Включить музыку титров
        if (this.elements.bgmPlayer && MUSIC.ending_theme) {
            this.elements.bgmPlayer.src = `assets/music/${MUSIC.ending_theme.file}`;
            this.elements.bgmPlayer.volume = this.settings.musicVolume;
            this.elements.bgmPlayer.play().catch(() => { });
        }

        // Заполнить титры
        this.populateCredits();

        // Запустить слайдшоу фонов
        this.startCreditsBackgrounds();

        // Запустить анимацию титров
        this.animateCredits();

        // Обработчик пропуска
        const skipBtn = document.getElementById('credits-skip');
        const creditsScreen = document.getElementById('credits-screen');

        const skipHandler = () => {
            if (this.creditsCanSkip) {
                this.endCredits();
            }
        };

        skipBtn?.addEventListener('click', skipHandler);
        creditsScreen?.addEventListener('click', skipHandler);
    }

    /**
     * Заполнить титры персонажами
     */
    populateCredits() {
        const creditsContent = document.getElementById('credits-content');
        if (!creditsContent) return;

        // Данные для титров
        const creditsData = [
            {
                name: 'Даша Волга',
                role: 'Главная героиня',
                description: 'Лидер клуба. Не сдалась, когда все потеряли надежду, и повела подруг на спасение Кати.',
                sprite: 'assets/characters/dasha/happy.png'
            },
            {
                name: 'Вероника',
                role: 'Хранительница тайны',
                description: 'Владелица того самого шкафа бабушки. Раскрыла секреты временного портала.',
                sprite: 'assets/characters/veronika/thinking.png'
            },
            {
                name: 'Катя',
                role: 'Пропавшая подруга',
                description: 'Белка, которая первой попала в прошлое. Две недели ждала подруг и не теряла веру.',
                sprite: 'assets/characters/katya/happy.png'
            },
            {
                name: 'Диана',
                role: 'Голос разума',
                description: 'Экономист ВШЭ с крепкими нервами. Поддерживала команду в трудные моменты.',
                sprite: 'assets/characters/diana/neutral.png'
            },
            {
                name: 'Полина',
                role: 'Мозг операции',
                description: 'Математик и аналитик. Рассчитывала вероятности и объяснила временную дилатацию.',
                sprite: 'assets/characters/polina/thinking.png'
            },
            {
                name: 'Лиза',
                role: 'Английская поддержка',
                description: 'Мама Василисы и учитель английского. Friendship is magic — её девиз.',
                sprite: 'assets/characters/liza/happy.png'
            },
            {
                name: 'Пахом',
                role: 'Легендарный NPC',
                description: 'Местный бомж с заминированным тапком. Без него шкаф бы не нашли!',
                sprite: 'assets/characters/pahom/neutral.png'
            }
        ];

        let html = '<div class="credits-section-title">Клуб одиноких сердец</div>';

        creditsData.forEach((char, index) => {
            // Чередуем слева/справа
            const position = index % 2 === 0 ? 'position-left' : 'position-right';
            html += `
                <div class="credits-character ${position}" data-index="${index}">
                    <img src="${char.sprite}" alt="${char.name}" onerror="this.style.display='none'">
                    <h3>${char.name}</h3>
                    <p class="credits-role">${char.role}</p>
                    <p class="credits-description">${char.description}</p>
                </div>
            `;
        });

        // Фраза Даши — по центру
        html += `
            <div class="credits-character" data-index="${creditsData.length}" style="left: 50%; transform: translate(-50%, -50%); width: 60%;">
                <h3>Слово Даше:</h3>
                <p class="credits-description" style="font-style: italic; max-width: 600px; font-size: 1.2rem;">
                    «Рада, что мы все собрались спустя столько лет. Хоть время и раскидало нас по всей России — всем спасибо, всех люблю! 💖»
                </p>
            </div>
        `;

        creditsContent.innerHTML = html;
    }

    /**
     * Запустить слайдшоу фонов
     */
    startCreditsBackgrounds() {
        const bg = document.getElementById('credits-bg');
        if (!bg) return;

        // Фильтруем фоны — исключаем black.png
        const backgrounds = Object.values(BACKGROUNDS)
            .filter(b => !b.file.includes('black'))
            .map(b => `assets/backgrounds/${b.file}`);

        let currentBg = 0;

        // Первый фон
        bg.style.backgroundImage = `url(${backgrounds[0]})`;
        bg.style.opacity = '0.5';

        // Смена фонов каждые 6 секунд с медленным затуханием
        this.creditsBackgroundInterval = setInterval(() => {
            currentBg = (currentBg + 1) % backgrounds.length;

            // Медленное затухание
            bg.style.transition = 'opacity 2s ease-in-out';
            bg.style.opacity = '0';

            setTimeout(() => {
                bg.style.backgroundImage = `url(${backgrounds[currentBg]})`;
                bg.style.opacity = '0.5';
            }, 2000);
        }, 6000);
    }

    /**
     * Анимация титров — показывать по очереди, по одному
     */
    animateCredits() {
        const characters = document.querySelectorAll('.credits-character');
        const title = document.querySelector('.credits-section-title');
        let currentIndex = 0;

        // Сначала показываем заголовок
        if (title) {
            title.classList.add('visible');
        }

        const showNext = () => {
            // Скрыть предыдущего персонажа
            if (currentIndex > 0) {
                const prevCharacter = characters[currentIndex - 1];
                if (prevCharacter) {
                    prevCharacter.classList.remove('visible');
                    prevCharacter.classList.add('fading-out');
                }
            }

            // Скрываем заголовок после первого персонажа
            if (currentIndex === 1 && title) {
                title.classList.remove('visible');
            }

            if (currentIndex < characters.length) {
                const character = characters[currentIndex];
                character.classList.add('visible');
                character.classList.remove('fading-out');
                currentIndex++;

                // Фраза Даши (последний элемент) — 10 секунд, остальные — 5 секунд
                const delay = currentIndex === characters.length ? 10000 : 5000;
                this.creditsTimeout = setTimeout(showNext, delay);

            } else {
                // Все персонажи показаны — разрешить пропуск
                this.creditsCanSkip = true;
                document.getElementById('credits-skip')?.classList.remove('hidden');

                // Через 4 секунды показать финальную надпись
                this.creditsTimeout = setTimeout(() => {
                    this.showFinalCredits();
                }, 4000);
            }
        };

        // Начать через 2 секунды (показать заголовок)
        this.creditsTimeout = setTimeout(showNext, 2000);
    }

    /**
     * Показать финальную надпись
     */
    showFinalCredits() {
        const creditsContent = document.getElementById('credits-content');
        const finalDiv = document.getElementById('credits-final');

        if (creditsContent) {
            creditsContent.style.opacity = '0';
            creditsContent.style.transition = 'opacity 2s ease';
        }

        setTimeout(() => {
            if (finalDiv) {
                finalDiv.classList.remove('hidden');
                finalDiv.classList.add('visible');
            }
            this.creditsFinished = true;
        }, 2000);
    }

    /**
     * Завершить титры
     */
    endCredits() {
        // Остановить интервалы
        if (this.creditsBackgroundInterval) {
            clearInterval(this.creditsBackgroundInterval);
            this.creditsBackgroundInterval = null;
        }
        if (this.creditsTimeout) {
            clearTimeout(this.creditsTimeout);
            this.creditsTimeout = null;
        }

        // Сбросить состояние
        const creditsContent = document.getElementById('credits-content');
        const finalDiv = document.getElementById('credits-final');
        const skipBtn = document.getElementById('credits-skip');

        if (creditsContent) creditsContent.style.opacity = '1';
        if (finalDiv) {
            finalDiv.classList.add('hidden');
            finalDiv.classList.remove('visible');
        }
        if (skipBtn) skipBtn.classList.add('hidden');

        // Очистить классы visible
        document.querySelectorAll('.credits-character, .credits-divider, .credits-section-title').forEach(el => {
            el.classList.remove('visible');
        });

        // Вернуться в меню
        this.returnToMenu();
    }

    /**
     * Начать квест с поиском тапка
     */
    startSlipperQuest() {
        // Случайно выбираем локацию для тапка
        const locations = ['class', 'school', 'park', 'library', 'basement'];
        this.slipperLocation = locations[Math.floor(Math.random() * locations.length)];
        this.visitedLocations.clear();
        this.hasFoundSlipper = false;
        console.log('Тапок спрятан в:', this.slipperLocation);
    }

    /**
     * Показать карту
     */
    showMap(returnScene = null) {
        this.isMapOpen = true;
        this.mapReturnScene = returnScene;

        // Сохраняем текущий фон
        this.savedBackground = this.elements.backgroundLayer.style.backgroundImage;

        // Показываем фон карты
        this.changeBackground('map');

        // Скрываем персонажей
        this.elements.charLeft.style.opacity = '0';
        this.elements.charCenter.style.opacity = '0';
        this.elements.charRight.style.opacity = '0';

        const mapPanel = document.getElementById('map-panel');
        if (mapPanel) {
            mapPanel.classList.remove('hidden');

            // Обновляем состояние локаций
            const locationBtns = mapPanel.querySelectorAll('.map-location');
            locationBtns.forEach(btn => {
                const loc = btn.dataset.location;
                btn.classList.remove('visited', 'found');

                if (this.visitedLocations.has(loc)) {
                    btn.classList.add('visited');
                }
                if (this.hasFoundSlipper && loc === this.slipperLocation) {
                    btn.classList.add('found');
                }
            });
        }

        // Скрываем диалоговое окно
        if (this.elements.dialogueBox) {
            this.elements.dialogueBox.style.opacity = '0';
        }
    }

    /**
     * Скрыть карту
     */
    hideMap() {
        this.isMapOpen = false;

        const mapPanel = document.getElementById('map-panel');
        if (mapPanel) {
            mapPanel.classList.add('hidden');
        }

        // Возвращаем персонажей
        this.elements.charLeft.style.opacity = '1';
        this.elements.charCenter.style.opacity = '1';
        this.elements.charRight.style.opacity = '1';

        // Возвращаем диалоговое окно
        if (this.elements.dialogueBox) {
            this.elements.dialogueBox.style.opacity = '1';
        }
    }

    /**
     * Обработка клика по локации на карте
     */
    handleMapClick(locationId, bgId) {
        this.visitedLocations.add(locationId);

        // Скрываем карту
        const mapPanel = document.getElementById('map-panel');
        if (mapPanel) {
            mapPanel.classList.add('hidden');
        }
        this.isMapOpen = false;

        // Меняем фон на локацию
        this.changeBackground(bgId);
        this.isExploringLocation = true;

        // Очищаем всех персонажей (Пахом не должен быть в локациях поиска)
        this.elements.charLeft.innerHTML = '';
        this.elements.charCenter.innerHTML = '';
        this.elements.charRight.innerHTML = '';

        // Возвращаем диалоговое окно
        if (this.elements.dialogueBox) {
            this.elements.dialogueBox.style.opacity = '1';
        }

        // Кнопка возврата на карту
        const returnBtn = document.getElementById('btn-return-map');

        // Специальная логика для гаражей
        if (locationId === 'garazh') {
            if (this.hasFoundSlipper) {
                // Тапок найден - продолжаем сюжет
                this.isExploringLocation = false;
                this.isWaitingForMap = false;
                if (returnBtn) returnBtn.classList.add('hidden');

                // Восстанавливаем видимость персонажей
                this.elements.charLeft.style.opacity = '1';
                this.elements.charCenter.style.opacity = '1';
                this.elements.charRight.style.opacity = '1';

                this.showNotification('Возвращаемся к Пахому с тапком!');
                setTimeout(() => {
                    this.gotoLabel('slipper_quest_found');
                }, 1500);

            } else {
                // Тапок не найден - Пахом ругается
                this.elements.speakerName.textContent = 'Пахом';
                this.elements.speakerName.style.color = '#8B4513';
                this.elements.dialogueText.textContent = 'Вы ещё не нашли мой тапок?! А ну ищите дальше, мля!';

                // Автоматически возвращаемся на карту через 2.5 сек
                setTimeout(() => {
                    this.returnToMapFromLocation();
                }, 2500);
            }
            return;
        }

        // Проверяем, нашли ли тапок в этой локации
        if (locationId === this.slipperLocation && !this.hasFoundSlipper) {
            this.hasFoundSlipper = true;
            this.showNotification('🥿 Вы нашли тапок Пахома!');

            // Показываем диалог находки
            this.showLocationDialogue(locationId, true);
        } else if (this.hasFoundSlipper) {
            // Тапок уже найден — напоминаем вернуться в гаражи
            this.elements.speakerName.textContent = '';
            this.elements.dialogueText.textContent = 'Тапок уже найден! Нужно вернуться в гаражи к Пахому.';
            this.showNotification('🔧 Идите в Гаражи!');
        } else {
            // Диалог поиска в локации
            this.showLocationDialogue(locationId, false);
        }

        // Показываем кнопку возврата на карту
        if (returnBtn) {
            returnBtn.classList.remove('hidden');
        }
    }

    /**
     * Показать диалог для локации
     */
    showLocationDialogue(locationId, foundSlipper) {
        const dialogues = {
            'class': {
                search: 'Девушки тщательно осматривают класс. Под партами, в шкафах, за доской... Ничего похожего на тапок.',
                found: 'Под учительским столом что-то пахнет и блестит... Это же тапок Пахома! Заминированный, как он и говорил!'
            },
            'school': {
                search: 'Школьный двор пуст. Девушки проверяют скамейки и кусты, но тапка нигде нет.',
                found: 'За углом школы, в куче листьев — тапок! Пахом будет рад!'
            },
            'park': {
                search: 'В парке много скамеек и деревьев. Белки смотрят с любопытством, но тапка не видно.',
                found: 'Под старым дубом, среди желудей — заветный тапок Пахома!'
            },
            'library': {
                search: 'Пыльные полки, древние книги... Атмосфера загадочная, но тапка здесь нет.',
                found: 'Между томами Достоевского и Толстого притаился тапок! Пахом говорил, что любит читать...'
            },
            'basement': {
                search: 'В подвале темно и страшно. Девушки быстро осматриваются, но ничего не находят.',
                found: 'В тёмном углу подвала мерцает что-то... Тапок! Как он сюда попал?!'
            }
        };

        const dialogue = dialogues[locationId];
        if (dialogue) {
            this.elements.speakerName.textContent = '';
            this.elements.dialogueText.textContent = foundSlipper ? dialogue.found : dialogue.search;
        }
    }

    /**
     * Вернуться на карту из локации
     */
    returnToMapFromLocation() {
        this.isExploringLocation = false;

        // Скрываем кнопку возврата
        const returnBtn = document.getElementById('btn-return-map');
        if (returnBtn) {
            returnBtn.classList.add('hidden');
        }

        // Показываем карту
        this.showMap(this.mapReturnScene);
    }

    /**
     * Инициализация обработчиков карты
     */
    initMapHandlers() {
        const mapPanel = document.getElementById('map-panel');
        if (!mapPanel) return;

        // Обработчики для локаций
        const locationBtns = mapPanel.querySelectorAll('.map-location');
        locationBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const loc = btn.dataset.location;
                const bg = btn.dataset.bg;
                this.handleMapClick(loc, bg);
            });
        });

        // Кнопка выхода
        const exitBtn = document.getElementById('btn-exit-map');
        if (exitBtn) {
            exitBtn.addEventListener('click', () => {
                this.hideMap();
                // Возврат к сцене
                if (this.mapReturnScene) {
                    this.gotoLabel(this.mapReturnScene);
                }
            });
        }

        // Кнопка возврата на карту
        const returnBtn = document.getElementById('btn-return-map');
        if (returnBtn) {
            returnBtn.addEventListener('click', () => {
                this.returnToMapFromLocation();
            });
        }
    }
}

// Запуск движка
document.addEventListener('DOMContentLoaded', () => {
    window.novelEngine = new NovelEngine();
});
