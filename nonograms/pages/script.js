const body = document.querySelector("body");
body.classList.add("body");
const wrapper = document.createElement("div");
wrapper.classList.add("wrapper");
body.append(wrapper);

const header = document.createElement("header");
header.classList.add("header");
const main = document.createElement("main");
main.classList.add("main");
const footer = document.createElement("footer");
footer.classList.add("footer");
wrapper.append(header, main, footer);

// создадим заголовок в header******************************************
const headerTitle = document.createElement("h1");
headerTitle.classList.add("header_title");
headerTitle.innerHTML = "Nonograms";

//создадим навигацию**************************************************
const navMenu = document.createElement("nav");
navMenu.classList.add("navMenu")

const headerMenu = document.createElement("ul");
headerMenu.classList.add("header_menu")

const menuItemSelect = document.createElement("li");
menuItemSelect.classList.add("menu_item", "select");
menuItemSelect.innerHTML = "Select level";

const menuItemReplay = document.createElement("li");
menuItemReplay.classList.add("menu_item", "replay");
menuItemReplay.innerHTML = "Replay";

const menuItemSave = document.createElement("li");
menuItemSave.classList.add("menu_item", "save");
menuItemSave.innerHTML = "Save";

const menuItemTheme = document.createElement("li");
menuItemTheme.classList.add("menu_item", "theme");
menuItemTheme.innerHTML = "Dark";

//создадим кнопку выключения звука*************************************
const headerButtons = document.createElement("div");
headerButtons.classList.add("header_buttons");
const headerButtonsMute = document.createElement("div");
headerButtonsMute.classList.add("header_buttons__mute", "button");
headerButtons.append(headerButtonsMute);
headerButtonsMute.style.backgroundImage

//слушатель выключения звука******************************************
const audioClick = new Audio("../assets/sound/click.mp3");
audioClick.muted = true;
headerButtonsMute.addEventListener("click", (ev) => {
    if (audioClick.muted) {
        audioClick.muted = false;
    }
    else {
        audioClick.muted = true;
    }
    ev.currentTarget.classList.toggle("header_buttons__up");
})

headerMenu.append(menuItemSelect, menuItemReplay, menuItemSave, menuItemTheme);
navMenu.append(headerMenu);
header.append(headerTitle, navMenu, headerButtons);

const playground = document.createElement("div");
playground.classList.add("playground");
main.append(playground);


// переключение темной-светлой темы
menuItemTheme.addEventListener("click", () => {
    wrapper.classList.toggle("wrapper__light");
    body.classList.toggle("body__light");
    test.classList.toggle("playground__light");
    if(menuItemTheme.innerHTML === "Dark") {
        menuItemTheme.innerHTML = "Light"
    }
    else {
        menuItemTheme.innerHTML = "Dark";
    }
})

const arrPlay = [
    [1, 0, 0, 0, 1],
    [0, 1, 0, 1, 0],
    [0, 0, 1, 0, 0],
    [0, 1, 0, 1, 0],
    [1, 0, 0, 0, 1],
];

//заполняем игровое поле
for (let i = 0; i < arrPlay.length; i++) {
    const row = document.createElement("div");
    row.classList.add(`row`);
    playground.append(row);
    for (let j = 0; j < arrPlay[i].length; j++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        row.append(cell);
        cell.dataset.y = `${i}`;
        cell.dataset.x = `${j}`;
    }
}
// создаем копию массива задания
const arrayAnswer = arrPlay.map((element) => element.map((element) => element));
// заполняем массив нолями

for (let i = 0; i < arrayAnswer.length; i++) {
    arrayAnswer[i].fill(0);
}
// пишем функцию проверки победы игрока
function checkWin () {
    for (let i = 0; i < arrayAnswer.length; i++) {
        for (let j = 0; j < arrayAnswer[i].length; j++) {
            if (arrayAnswer[i][j] != arrPlay[i][j]) {
                return false
            }
        }
    }
    return true;
}

// вешаем слушатель на каждую ячейку для левого клика
const arrCell = document.querySelectorAll('.cell');
for (let i = 0; i < arrCell.length; i++) {
    arrCell[i].addEventListener("click", (event) => {
        audioClick.play();
        event.currentTarget.classList.toggle("cell_black");
        const x = event.currentTarget.dataset.x;
        const y = event.currentTarget.dataset.y;
// проверяем - была-ли нажата уже эта ячейка
        if (arrayAnswer[y][x] === 1) {
            arrayAnswer[y][x] = 0;
        }
        else {
            arrayAnswer[y][x] = 1;
        }
        if (checkWin()) {
            console.log(checkWin());
            window.alert("Вы победили, поздравляю");
        }
    })
}
