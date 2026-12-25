// Прочитанные сказки и их идентификаторы
let readStories = [];
const stories = ["morozko", "momotaro", "anansi", "zayac", "lev"];

// Обновление счётчика и шестой карточки
function updateProgress() {
    document.getElementById("progress").textContent =
        "Прочитано сказок: " + readStories.length + " из 5";

    if (readStories.length >= 3) {
        document.getElementById("ownStory").disabled = false;
        document.getElementById("unlockMessage").textContent =
            "Твоя сказка открыта!";
    } else {
        document.getElementById("ownStory").disabled = true;
        document.getElementById("unlockMessage").textContent =
            "Прочитай три разные сказки и ответь на вопросы, чтобы создать свою!";
    }
}

// Открытие выбранной сказки
function openStory(name) {
    if (name === "creator" && readStories.length < 3) {
        return;
    }

    document.getElementById("library").hidden = true;
    document.getElementById(name).hidden = false;

    if (stories.includes(name)) {
        const feedback = document.getElementById("feedback-" + name);
        feedback.textContent = "";

        if (readStories.includes(name)) {
            feedback.textContent = "Эта сказка уже засчитана.";
        }
    }

    window.scrollTo(0, 0);
}

// Возвращение на главную страницу
function back(name) {
    document.getElementById(name).hidden = true;
    document.getElementById("library").hidden = false;
    window.scrollTo(0, 0);
}

// Проверка ответа и подтверждение прочтения сказки
function finishStory(name) {
    if (!stories.includes(name)) {
        return;
    }

    if (!readStories.includes(name)) {
        const answer = document.getElementById("answer-" + name).value;
        const feedback = document.getElementById("feedback-" + name);

        if (answer !== "yes") {
            if (answer === "") {
                feedback.textContent = "Сначала выбери ответ на вопрос.";
            } else {
                feedback.textContent =
                    "Не совсем верно. Попробуй вспомнить сюжет и ответить ещё раз.";
            }
            return;
        }

        readStories.push(name);
    }

    updateProgress();
    back(name);
}

// Сброс прогресса
function resetProgress() {
    if (!confirm("Начать путешествие заново и сбросить прочитанные сказки?")) {
        return;
    }

    readStories = [];
    updateProgress();

    for (const name of stories) {
        document.getElementById("answer-" + name).value = "";
        document.getElementById("feedback-" + name).textContent = "";
    }

    document.getElementById("result").hidden = true;
    generatedTitle = "";
    generatedText = "";
}

// Текст и название новой сказки
let generatedTitle = "";
let generatedText = "";

// Создание сказки из выбранных вариантов
function createStory() {
    if (readStories.length < 3) {
        return;
    }

    const hero = document.getElementById("hero").value;
    const place = document.getElementById("place").value;
    const item = document.getElementById("item").value;
    const helper = document.getElementById("helper").value;
    const task = document.getElementById("task").value;
    const ending = document.getElementById("ending").value;

    // Действие волшебного предмета
    let magic = "";

    if (item === "фонарь") {
        magic = "Его живой свет разогнал тьму и показал друзьям безопасную тропу.";
    } else if (item === "ключ") {
        magic = "Он открыл запертую волшебную дверь, за которой нашёлся путь к разгадке.";
    } else if (item === "карта") {
        magic = "На ней возникла золотая дорожка, которая привела друзей к разгадке.";
    } else {
        magic = "Его чистый звон разрушил преграду и помог друзьям продолжить путь.";
    }

    // Собираем название и текст из выбранных вариантов
    generatedTitle =
        hero.charAt(0).toUpperCase() + hero.slice(1) + " и волшебный " + item;

    // У карты другой род, поэтому название исправляем отдельно.
    if (item === "карта") {
        generatedTitle =
            hero.charAt(0).toUpperCase() + hero.slice(1) + " и волшебная карта";
    }

    generatedText =
        "Однажды " + place + " появился необычный герой — " + hero + ". " +
        "Как-то раз местные жители обратились за помощью: нужно было " + task + ".\n\n" +
        "Герой отправился в путь. Вскоре на помощь пришёл новый друг — " +
        helper + ". Вместе они преодолели крутые тропы и бурный поток.\n\n" +
        "У старого дерева друзья обнаружили волшебный предмет: " + item +
        ". " + magic + "\n\n" +
        "Последнее испытание оказалось самым трудным. Но благодаря смекалке " +
        "и взаимной поддержке друзьям наконец удалось " + task + ".\n\n" +
        ending + "\n\n" +
        "Так родилась история о том, что вместе можно справиться даже с трудной задачей.";

    // Показываем результат
    document.getElementById("storyTitle").textContent = generatedTitle;
    document.getElementById("storyResult").textContent = generatedText;
    document.getElementById("result").hidden = false;
    document.getElementById("result").scrollIntoView({ behavior: "smooth" });
}

// Скачивание созданной истории в текстовом формате
function downloadStory() {
    if (generatedText === "" || readStories.length < 3) {
        return;
    }

    const text = generatedTitle + "\n\n" + generatedText;
    const file = new Blob(["\uFEFF", text], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(file);

    link.href = url;
    link.download = "Моя сказка.txt";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(function () {
        URL.revokeObjectURL(url);
    }, 1000);
}

// Обновление состояния при первом открытии сайта
updateProgress();