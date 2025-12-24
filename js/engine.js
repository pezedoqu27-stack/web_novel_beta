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
        this.currentIndex = 0;
        this.currentLabel = null;
        this.isTyping = false;
        this.isAutoMode = false;
        this.isSkipMode = false;
        this.gameStarted = false;
        this.currentSpeaker = null;

        // История выборов - сохраняется между сессиями
        this.choiceHistory = {};

        // Лог диалогов текущей сессии
        this.dialogueLog = [];

        // Настройки
        this.settings = {
            textSpeed: 50,
            autoDelay: 3000,
            musicVolume: 0.7,
            sfxVolume: 0.8
        };

        // Кэш изображений
        this.imageCache = {};
        this.preloadedImages = new Set();

        // Таймеры
        this.currentTypeInterval = null;
        this.currentFullText = '';
        this.autoTimeout = null;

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
            btnSave: document.getElementById('btn-save'),
            btnLoad: document.getElementById('btn-load'),
            btnLog: document.getElementById('btn-log'),
            btnAuto: document.getElementById('btn-auto'),
            btnSkip: document.getElementById('btn-skip'),
            btnFullscreen: document.getElementById('btn-fullscreen'),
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
        this.elements.btnContinue?.addEventListener('click', () => this.showSaveScreen('load'));
        this.elements.btnSettings?.addEventListener('click', () => this.showSettings());
        this.elements.btnGallery?.addEventListener('click', () => this.showGallery());
        this.elements.btnSettingsBack?.addEventListener('click', () => this.hideSettings());

        // Игровой процесс
        this.elements.dialogueBox?.addEventListener('click', () => this.handleClick());
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));

        // UI кнопки
        this.elements.btnSave?.addEventListener('click', () => this.showSaveScreen('save'));
        this.elements.btnLoad?.addEventListener('click', () => this.showSaveScreen('load'));
        this.elements.btnLog?.addEventListener('click', () => this.showLog());
        this.elements.btnAuto?.addEventListener('click', () => this.toggleAutoMode());
        this.elements.btnSkip?.addEventListener('click', () => this.toggleSkipMode());
        this.elements.btnFullscreen?.addEventListener('click', () => this.toggleFullscreen());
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

        // Смена фона
        if (scene.background) {
            this.changeBackground(scene.background);
        }

        // Смена музыки
        if (scene.music !== undefined) {
            this.changeMusic(scene.music);
        }

        // Обновление персонажей
        this.updateCharacters(scene.characters || [], scene.speaker);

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
                } else if (scene.goto) {
                    setTimeout(() => this.gotoLabel(scene.goto), 500);
                }
            });
        }

        // Предзагрузка следующих сцен
        this.preloadNextScenes();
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
        if (bgId === 'black') {
            this.elements.backgroundLayer.style.opacity = '0';
            setTimeout(() => {
                this.elements.backgroundLayer.style.backgroundImage = 'none';
                this.elements.backgroundLayer.style.backgroundColor = '#000000';
                this.elements.backgroundLayer.style.opacity = '1';
            }, 300);
            return;
        }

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
        if (this.isTyping) {
            this.finishTyping();
        } else if (!this.hasChoices()) {
            this.advance();
        }
    }

    /**
     * Обработка нажатия клавиш
     */
    handleKeyPress(e) {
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
        this.showNotification('Галерея будет доступна в будущих обновлениях');
    }

    /**
     * Возврат в меню
     */
    returnToMenu() {
        this.isAutoMode = false;
        this.isSkipMode = false;
        this.elements.btnAuto?.classList.remove('active');
        this.elements.btnSkip?.classList.remove('active');
        this.elements.bgmPlayer?.pause();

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
    }

    /**
     * Конец игры
     */
    endGame() {
        this.elements.speakerName.textContent = '';
        this.elements.dialogueText.textContent = 'Конец. Спасибо за игру! 💖';
        this.elements.clickIndicator.style.display = 'none';
        this.elements.choicesPanel.classList.add('hidden');

        setTimeout(() => {
            this.returnToMenu();
        }, 4000);
    }
}

// Запуск движка
document.addEventListener('DOMContentLoaded', () => {
    window.novelEngine = new NovelEngine();
});
