/**
 * Конфигурация персонажей визуальной новеллы "Клуб одиноких сердец"
 * 
 * ИНСТРУКЦИЯ ПО ДОБАВЛЕНИЮ ИЗОБРАЖЕНИЙ:
 * 
 * 1. Создайте папки для каждого персонажа в assets/characters/
 *    Пример: assets/characters/veronika/
 * 
 * 2. Добавьте PNG изображения с прозрачным фоном
 *    Рекомендуемый размер: 600×1200 px
 *    Именование: emotion.png (например: neutral.png, happy.png)
 * 
 * 3. Доступные эмоции по умолчанию:
 *    - neutral (нейтральная)
 *    - happy (радость)
 *    - sad (грусть)
 *    - angry (злость)
 *    - surprised (удивление)
 *    - embarrassed (смущение)
 *    - thinking (задумчивость)
 *    - laughing (смех)
 * 
 * 4. Если добавляете новую эмоцию, добавьте её в массив sprites персонажа
 */

const CHARACTERS = {
    veronika: {
        name: "Вероника",
        color: "#e74c3c", // Красный - учитель истории
        description: "Учитель истории, живёт в Екате, любит раскопки в Сибири",
        sprites: ["angry", "happy", "neutral", "thinking"],
        basePath: "assets/characters/veronika/"
    },

    katya: {
        name: "Катя",
        nickname: "Белка",
        color: "#f39c12", // Оранжевый - будущий таможенник
        description: "Будущий таможенник из Нижнего Новгорода, видела Жукова вблизи",
        sprites: ["angry", "happy", "neutral", "thinking"],
        basePath: "assets/characters/katya/"
    },

    diana: {
        name: "Диана",
        color: "#9b59b6", // Фиолетовый - экономист ВШЭ
        description: "Руководитель отдела тендеров, закончила ВШЭ, мечтает о Дубае",
        sprites: ["angry", "happy", "neutral", "sad"],
        basePath: "assets/characters/diana/"
    },

    polina: {
        name: "Полина",
        color: "#3498db", // Синий - математик и информатик
        description: "Будущая учительница матана и информатики из Сургута",
        sprites: ["angry", "happy", "neutral", "thinking"],
        basePath: "assets/characters/polina/"
    },

    liza: {
        name: "Лиза",
        color: "#2ecc71", // Зелёный - учитель английского
        description: "Учитель английского из Лысьвы, мама Василисы",
        sprites: ["angry", "happy", "neutral", "sad"],
        basePath: "assets/characters/liza/"
    },

    dasha: {
        name: "Даша Волга",
        color: "#ff6b9d", // Розовый - дизайнер
        description: "Экономист и графический дизайнер, любит Фигму и Stray Kids",
        sprites: ["angry", "happy", "neutral", "sad", "sad2"],
        basePath: "assets/characters/dasha/"
    },

    pakhom: {
        name: "Пахом",
        color: "#8B4513", // Коричневый - бомж
        description: "Местный бомж, тусуется у гаражей, одержим заминированным тапком",
        sprites: ["neutral", "aggressive"],
        basePath: "assets/characters/pahom/"
    }
};

/**
 * Получить путь к спрайту персонажа
 * @param {string} charId - ID персонажа (veronika, katya, diana, polina, liza, dasha)
 * @param {string} emotion - Эмоция (neutral, happy, sad, etc.)
 * @returns {string} Путь к изображению
 */
function getCharacterSprite(charId, emotion = "neutral") {
    const char = CHARACTERS[charId];
    if (!char) {
        console.warn(`Персонаж ${charId} не найден`);
        return "";
    }
    return `${char.basePath}${emotion}.png`;
}

/**
 * Получить имя персонажа для отображения
 * @param {string} charId - ID персонажа
 * @returns {string} Имя персонажа
 */
function getCharacterName(charId) {
    const char = CHARACTERS[charId];
    return char ? char.name : charId;
}

/**
 * Получить цвет персонажа для UI
 * @param {string} charId - ID персонажа
 * @returns {string} HEX цвет
 */
function getCharacterColor(charId) {
    const char = CHARACTERS[charId];
    return char ? char.color : "#ffffff";
}
