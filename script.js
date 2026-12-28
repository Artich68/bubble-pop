const $ = id => document.getElementById(id);

const screens = document.querySelectorAll(".screen");

const themes = {
    ocean: {
        name: "Ocean", price: 0,
        bg: "#e6f6ff", primary: "#168de0",
        secondary: "#70cbf5", text: "#174e73",
        bubble1: "#ffffff", bubble2: "#42c2ff",
        bubble3: "#147bd1",
        field: "linear-gradient(135deg,#e8faff,#b5e7ff)"
    },

    purple: {
        name: "Purple", price: 30,
        bg: "#f0e5ff", primary: "#8745c5",
        secondary: "#c18aff", text: "#57327a",
        bubble1: "#ffffff", bubble2: "#c18aff",
        bubble3: "#7636b8",
        field: "linear-gradient(135deg,#f6edff,#d6b4ff)"
    },

    sunset: {
        name: "Sunset", price: 60,
        bg: "#ffeadc", primary: "#e87937",
        secondary: "#ffb36b", text: "#87451e",
        bubble1: "#ffffff", bubble2: "#ff9d43",
        bubble3: "#e65b35",
        field: "linear-gradient(135deg,#fff0d9,#ffc18c)"
    },

    nature: {
        name: "Nature", price: 100,
        bg: "#e1f5e8", primary: "#29945b",
        secondary: "#83d7a2", text: "#245e40",
        bubble1: "#ffffff", bubble2: "#67d68c",
        bubble3: "#23834b",
        field: "linear-gradient(135deg,#e9ffe9,#b5eac0)"
    },

    rose: {
        name: "Rose", price: 120,
        bg: "#ffe6ef", primary: "#d92d71",
        secondary: "#ff9fbd", text: "#81234b",
        bubble1: "#ffffff", bubble2: "#ff8eaf",
        bubble3: "#d92d71",
        field: "linear-gradient(135deg,#fff0f5,#ffc5dc)"
    },

    lemon: {
        name: "Lemon", price: 150,
        bg: "#fff9d9", primary: "#c99b16",
        secondary: "#ffe76b", text: "#80600c",
        bubble1: "#ffffff", bubble2: "#fff27a",
        bubble3: "#e7ae18",
        field: "linear-gradient(135deg,#fffde8,#fff0a5)"
    },

    space: {
        name: "Space", price: 180,
        bg: "#e6e8ff", primary: "#454dbb",
        secondary: "#929aff", text: "#292e78",
        bubble1: "#ffffff", bubble2: "#728bff",
        bubble3: "#30358e",
        field: "linear-gradient(135deg,#e2e5ff,#aeb7ff)"
    },

    mint: {
        name: "Mint", price: 200,
        bg: "#ddfff5", primary: "#159c91",
        secondary: "#7ce6d0", text: "#17665e",
        bubble1: "#ffffff", bubble2: "#7ef0d0",
        bubble3: "#159c91",
        field: "linear-gradient(135deg,#e4fff7,#a5efdf)"
    },

    candy: {
        name: "Candy", price: 230,
        bg: "#ffe6fc", primary: "#a34bc4",
        secondary: "#ed9be8", text: "#71327f",
        bubble1: "#ffffff", bubble2: "#ff9fe9",
        bubble3: "#9a57dc",
        field: "linear-gradient(135deg,#fff0ff,#f3baff)"
    },

    fire: {
        name: "Fire", price: 270,
        bg: "#ffe5df", primary: "#c43a25",
        secondary: "#ff926c", text: "#78251c",
        bubble1: "#ffffff", bubble2: "#ff7043",
        bubble3: "#b52222",
        field: "linear-gradient(135deg,#fff0dc,#ffb18d)"
    },

    neon: {
        name: "Neon Waves", price: 350,
        bg: "#e7e1ff", primary: "#6239c5",
        secondary: "#a58bff", text: "#35216d",
        bubble1: "#ffffff", bubble2: "#47dfff",
        bubble3: "#743be0",
        field: "repeating-linear-gradient(135deg,#b9a5ff 0px,#b9a5ff 12px,#8cecff 12px,#8cecff 24px,#f3a5ff 24px,#f3a5ff 36px)"
    },

    dots: {
        name: "Candy Dots", price: 400,
        bg: "#ffe5f6", primary: "#c34d9d",
        secondary: "#f49bd8", text: "#783263",
        bubble1: "#ffffff", bubble2: "#ff9fe9",
        bubble3: "#a64fcd",
        field: "radial-gradient(circle,#ffffff 4px,transparent 5px),linear-gradient(135deg,#ffc3e8,#b8eaff)",
        pattern: true
    },

    stripes: {
        name: "Color Stripes", price: 450,
        bg: "#fff0df", primary: "#db7531",
        secondary: "#ffb76d", text: "#78421f",
        bubble1: "#ffffff", bubble2: "#ffad5c",
        bubble3: "#d85d9b",
        field: "repeating-linear-gradient(45deg,#ffb7a5 0px,#ffb7a5 18px,#ffe18b 18px,#ffe18b 36px,#a9eaff 36px,#a9eaff 54px)"
    },

    galaxy: {
        name: "Galaxy", price: 500,
        bg: "#e9e1ff", primary: "#633bb3",
        secondary: "#a78aff", text: "#3d286e",
        bubble1: "#ffffff", bubble2: "#a78aff",
        bubble3: "#4b36a4",
        field: "radial-gradient(circle at 20% 30%,#ffffff 1px,transparent 3px),radial-gradient(circle at 80% 60%,#ffe48a 2px,transparent 4px),linear-gradient(135deg,#241b58,#593d9c,#22275f)"
    },

    liquid: {
        name: "Liquid Art", price: 600,
        bg: "#ffe5ed", primary: "#bd397f",
        secondary: "#f38cb9", text: "#77264e",
        bubble1: "#ffffff", bubble2: "#f38cb9",
        bubble3: "#803ec2",
        field: "radial-gradient(ellipse at 20% 30%,#ffb3da 0%,transparent 45%),radial-gradient(ellipse at 80% 70%,#a7dfff 0%,transparent 50%),linear-gradient(135deg,#ffe5b8,#c9b8ff)"
    }
};

const defaults = {
    coins: 0,
    best: 0,
    last: 0,
    total: 0,
    theme: "ocean",
    owned: ["ocean"],
    duration: 30
};

function loadData() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("bubblePopData")
        );

        if (!saved || typeof saved !== "object") {
            return { ...defaults };
        }

        return {
            ...defaults,
            ...saved,
            owned: Array.isArray(saved.owned)
                ? saved.owned
                : ["ocean"]
        };
    } catch {
        return { ...defaults };
    }
}

let data = loadData();

let score = 0;
let time = 30;
let ordinaryPops = 0;
let gameRunning = false;
let newRecord = false;

let bubbleInterval = null;
let timerInterval = null;

function saveData() {
    localStorage.setItem(
        "bubblePopData",
        JSON.stringify(data)
    );
}

function showScreen(name) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    $(name).classList.add("active");

    window.scrollTo(0, 0);
}

function updateWallet() {
    $("coins").textContent = data.coins;
}

function applyTheme() {
    const theme = themes[data.theme] || themes.ocean;

    const root = document.documentElement;

    root.style.setProperty("--bg", theme.bg);
    root.style.setProperty("--primary", theme.primary);
    root.style.setProperty("--secondary", theme.secondary);
    root.style.setProperty("--text", theme.text);
    root.style.setProperty("--bubble1", theme.bubble1);
    root.style.setProperty("--bubble2", theme.bubble2);
    root.style.setProperty("--bubble3", theme.bubble3);
    root.style.setProperty("--field-bg", theme.field);
}

function updateMenu() {
    updateWallet();

    $("menuBest").textContent = data.best;
    $("recordBest").textContent = data.best;
    $("recordLast").textContent = data.last;
    $("recordTotal").textContent = data.total;

    $("duration").value = String(data.duration);
}

function startGame() {
    clearInterval(bubbleInterval);
    clearInterval(timerInterval);

    score = 0;
    time = data.duration;
    ordinaryPops = 0;
    gameRunning = true;
    if (ysdk) {
    ysdk.features.GameplayAPI?.start();
    }
    newRecord = false;

    $("game").innerHTML = "";
    $("score").textContent = score;
    $("time").textContent = time;
    $("gameCoins").textContent = data.coins;
    $("progressBar").style.width = "100%";

    showScreen("gameScreen");

    createBubble();

    bubbleInterval = setInterval(() => {
        createBubble();
    }, 550);

    timerInterval = setInterval(() => {
        time--;

        $("time").textContent = time;

        $("progressBar").style.width =
            (time / data.duration * 100) + "%";

        if (time <= 0) {
            endGame();
        }
    }, 1000);
}

function createBubble() {
    if (!gameRunning) return;

    const game = $("game");

    if (game.querySelectorAll(".bubble").length >= 14) {
        return;
    }

    const bubble = document.createElement("div");

    const special = Math.random() < 0.12;

    bubble.className = special
        ? "bubble special"
        : "bubble";

    if (special) {
        bubble.textContent = "🪙";
    }

    const size = 58;

    const maxX = game.clientWidth - size;
    const maxY = game.clientHeight - size;

    bubble.style.left =
        Math.random() * Math.max(0, maxX) + "px";

    bubble.style.top =
        Math.random() * Math.max(0, maxY) + "px";

    bubble.addEventListener("pointerdown", () => {
        if (!gameRunning || bubble.classList.contains("popped")) {
            return;
        }

        bubble.classList.add("popped");

        if (special) {
            data.coins += 5;
        } else {
            score++;
            ordinaryPops++;
            data.total++;

            if (ordinaryPops % 5 === 0) {
                data.coins++;
            }
        }

        $("score").textContent = score;
        $("gameCoins").textContent = data.coins;

        updateWallet();
        saveData();

        setTimeout(() => bubble.remove(), 150);
    });

    game.appendChild(bubble);

    setTimeout(() => {
        bubble.remove();
    }, 2200);
}

function endGame() {
    if (!gameRunning) return;

    gameRunning = false;
    if (ysdk) {
    ysdk.features.GameplayAPI?.stop();
    }

    clearInterval(bubbleInterval);
    clearInterval(timerInterval);

    data.last = score;

    if (score > data.best) {
        data.best = score;
        newRecord = true;
    }

    saveData();
    updateMenu();

    $("finalScore").textContent = score;

    $("newRecord").textContent = newRecord
        ? "🏆 Новый рекорд!"
        : "Попробуй побить свой рекорд!";

    showScreen("result");
}

function quitGame() {
    if (!gameRunning) return;

    gameRunning = false;
    if (ysdk) {
    ysdk.features.GameplayAPI?.stop();
    }

    clearInterval(bubbleInterval);
    clearInterval(timerInterval);

    data.last = score;

    saveData();
    updateMenu();

    showScreen("menu");
}

function renderShop() {
    const container = $("shopItems");

    container.innerHTML = "";

    Object.entries(themes).forEach(([id, theme]) => {
        const owned = data.owned.includes(id);
        const selected = data.theme === id;

        const card = document.createElement("div");

        card.className = "shop-item";

        if (selected) {
            card.classList.add("selected");
        }

        card.innerHTML = `
             <div class="theme-preview"
                style="background:${theme.field};
                border:3px solid ${theme.secondary}">
             </div>

            <h3>${theme.name}</h3>

            <p>${theme.price === 0
                ? "Бесплатно"
                : "🪙 " + theme.price + " монет"}
            </p>

            <button></button>
        `;

        const button = card.querySelector("button");

        if (selected) {
            button.textContent = "Выбрано";
            button.disabled = true;
        } else if (owned) {
            button.textContent = "Выбрать";
        } else {
            button.textContent = "Купить";
        }

        button.addEventListener("click", () => {
            if (owned) {
                data.theme = id;
            } else {
                if (data.coins < theme.price) {
                    alert("Недостаточно монет!");
                    return;
                }

                data.coins -= theme.price;
                data.owned.push(id);
                data.theme = id;
            }

            saveData();
            applyTheme();
            updateMenu();
            renderShop();
        });

        container.appendChild(card);
    });
}

// Кнопки главного меню

$("playButton").addEventListener("click", startGame);

$("shopButton").addEventListener("click", () => {
    renderShop();
    showScreen("shop");
});

$("recordsButton").addEventListener("click", () => {
    updateMenu();
    showScreen("records");
});

$("settingsButton").addEventListener("click", () => {
    updateMenu();
    showScreen("settings");
});

// Возвращение в меню

document.querySelectorAll("[data-back]").forEach(button => {
    button.addEventListener("click", () => {
        updateMenu();
        showScreen("menu");
    });
});

$("quitButton").addEventListener("click", quitGame);

$("againButton").addEventListener("click", startGame);

$("resultMenuButton").addEventListener("click", () => {
    updateMenu();
    showScreen("menu");
});

// Настройки

$("duration").addEventListener("change", event => {
    data.duration = Number(event.target.value);
    saveData();
});

// Первоначальная загрузка

applyTheme();
updateMenu();
showScreen("menu");

const scrollTopButton = $("scrollTopButton");

window.addEventListener("scroll", () => {
    if (window.scrollY > 250) {
        scrollTopButton.classList.add("visible");
    } else {
        scrollTopButton.classList.remove("visible");
    }
});

scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// =================================
// YANDEX GAMES SDK
// =================================

let ysdk = null;

async function initYandexSDK() {
    if (!window.YaGames) {
        console.log("Игра запущена вне Яндекс Игр");
        return;
    }

    try {
        ysdk = await YaGames.init();

        console.log("Yandex Games SDK успешно подключён");

        // Сообщаем платформе, что игра готова
        ysdk.features.LoadingAPI?.ready();

        // Если игрок уже начал игру до инициализации SDK
        if (gameRunning) {
            ysdk.features.GameplayAPI?.start();
        }

    } catch (error) {
        console.error("Ошибка подключения Yandex SDK:", error);
    }
}

initYandexSDK();