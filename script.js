// Загружаем task.json и инициализируем игру внутри async функции во избежание проблем с top-level await в ES модулях
async function initApp() {
    let play = [];
    try {
        const response = await fetch("./json/task.json");
        play = await response.json();
    } catch (err) {
        console.error("Failed to load task.json", err);
        play = [];
    }

// выбираем игровое задание из json файла (массив заданий)
let idTask = 2;
let dark = false;
let arrPlay = [];
function createPlayArr (idTask) {
    if (play && play[idTask]) {
        arrPlay = play[idTask].task;
    } else {
        arrPlay = [[0,1],[1,0],[0,1]];
    }
};
createPlayArr(idTask);

const body = document.querySelector("body");
body.classList.add("body");
const wrapper = document.createElement("div");
wrapper.classList.add("wrapper");
body.append(wrapper);

const header = document.createElement("header");
header.classList.add("header");
const main = document.createElement("main");
main.classList.add("main");
// создаем блоки в main *****************************************
const playArea = document.createElement("div");
playArea.classList.add("play-area");
const playButtons = document.createElement("div");
playButtons.classList.add("play-buttons");

const playPause = document.createElement("div");
playPause.classList.add("play-pause");
playPause.innerHTML = "Pause";

const taskName = document.createElement("div");
taskName.classList.add("task-name");
function setTaskName (idTask) {
    taskName.textContent = `Task: ${play[idTask].description}`;
}
setTaskName(idTask);

const playTimer = document.createElement("div");
playTimer.classList.add("play-timer");
playTimer.innerHTML = "00:00";


// кнопка сдаваться
const giveUp = document.createElement("div");
giveUp.classList.add("give-up-button");
giveUp.textContent = "give up";

// кнопка рандомная игра
const randomButton = document.createElement("div");
randomButton.classList.add("random-button");
randomButton.textContent = "Random game";

// подпись вы проиграли
const titleLose = document.createElement("div");
titleLose.classList.add("title-lose");


// Удаляем старый вызов bestTimeDisplay вверху и перенесем в правильное место перед main.append
const bestTimeDisplay = document.createElement("div");
bestTimeDisplay.classList.add("best-time-display");
bestTimeDisplay.style.textAlign = "center";
bestTimeDisplay.style.marginTop = "35px";
bestTimeDisplay.style.fontSize = "20px";

function getBestTimeKey(taskId) {
    return `nonogram_best_time_${taskId}`;
}

function updateBestTimeDisplay() {
    const best = localStorage.getItem(getBestTimeKey(idTask));
    if (best) {
        bestTimeDisplay.textContent = `Best time: ${best}`;
    } else {
        bestTimeDisplay.textContent = `Best time: —`;
    }
}
updateBestTimeDisplay();

// создадим заголовок в header******************************************
const headerTitle = document.createElement("h1");
headerTitle.classList.add("header_title");
headerTitle.innerHTML = "Nonograms";

//создадим навигацию**************************************************
const navMenu = document.createElement("nav");
navMenu.classList.add("navMenu")

const headerMenu = document.createElement("ul");
headerMenu.classList.add("header_menu")


// создаем всплывающее меню выбора уровня игры**************************

const menuItemSelect = document.createElement("li");
menuItemSelect.classList.add("menu_item", "select");
menuItemSelect.innerHTML = "Level";


const menu = document.createElement("div");
menu.classList.add("menu");

menu.append(menuItemSelect);

const wrapItem = document.createElement("div");
wrapItem.classList.add("wrap-item");
menu.append(wrapItem);




const arr = ["5:5", "10:10", "15:15"];

for (let i = 0; i < 3; i++) {
    const menuItem = document.createElement("div");
    menuItem.classList.add("menu_item-select");
    menuItem.innerHTML = `Level: ${arr[i]}`;
    wrapItem.append(menuItem);
    for (let j = 0; j < play.length; j++) {
        if (play[j].level == `${arr[i]}`) {
            const menuItemSelect = document.createElement("div");
            menuItemSelect.classList.add("level-item");
            menuItemSelect.innerHTML = `${play[j].description}`;
            menuItem.append(menuItemSelect);
        }
    }
}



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
const audioClick = new Audio("./assets/sound/click.mp3");
const audioWin = new Audio("./assets/sound/win.mp3");
const audioLose = new Audio("./assets/sound/lose.mp3");
let muted = true
let clickSoundTimeout;
audioClick.muted = true;
audioWin.muted = true;
audioLose.muted = true;
function playClickSound() {
    window.clearTimeout(clickSoundTimeout);
    audioClick.pause();
    audioClick.currentTime = 0;
    audioClick.play();
    clickSoundTimeout = window.setTimeout(() => {
        audioClick.pause();
        audioClick.currentTime = 0;
    }, 100);
}

headerButtonsMute.addEventListener("click", (ev) => {
    if (muted) {
        muted = false;
        audioClick.muted = false;
        audioWin.muted = false;
        audioLose.muted = false;
    }
    else {
        muted = true;
        audioClick.muted = true;
        audioWin.muted = true;
        audioLose.muted = true;
    }
    ev.currentTarget.classList.toggle("header_buttons__up");
})

headerMenu.append(menu, menuItemReplay, menuItemSave, menuItemTheme);
navMenu.append(headerMenu);
header.append(headerTitle, navMenu, headerButtons);


// создаем массив подсказок сверху
let arrHelpUp = [];

function creatArrHelpUp (arrPlay) {
    arrHelpUp = [];
    for (let i = 0; i < arrPlay[0].length; i++) {
        let arrColumn = [];
        let count = 0;
        for (let j = 0; j < arrPlay.length; j++) {
    
            if (arrPlay[j][i] === 1) {
                count++
            }
            if (arrPlay[j][i] === 0 || j === arrPlay.length - 1) {
                if (count) {
                    arrColumn.push(count);
                }
                count = 0;
            }
        }
        arrHelpUp.push(arrColumn.reverse());
    }
}

creatArrHelpUp(arrPlay);

//создаем массив подсказок слева

let arrHelpLeft = [];

function creatArrHelpLeft (arrPlay) {
    arrHelpLeft = [];
    for (let i = 0; i < arrPlay.length; i++) {
        let arrRow = [];
        let count = 0;
        for (let j = 0; j < arrPlay[i].length; j ++) {
            if (arrPlay[i][j]) {
                count++
            }
           if (!arrPlay[i][j] || j === arrPlay[i].length - 1) {
                if(count) {
                    arrRow.push(count)
                };
                count = 0;
            }
        }
        arrHelpLeft.push(arrRow.reverse());
    }
}
creatArrHelpLeft(arrPlay);



// создаем игровое поле
const helpUp = document.createElement("div");
helpUp.classList.add("help-up");

// заполняем верхние подсказки

function fillHelpUp (arrPlay) {
    helpUp.innerHTML = "";
    for (let i = 0; i < arrPlay[0].length; i++) {
        const column = document.createElement("div");
        column.classList.add(`column`);
        helpUp.append(column);
        for (let j = 0; j < 5; j++) {
            const cell = document.createElement("div");
            if (!arrHelpUp[i][j]) {
                cell.innerHTML = ``;
            }
            else {
                cell.innerHTML = `${arrHelpUp[i][j]}`;
            }
            
            cell.classList.add("cell-help");
            if (dark) {
                cell.classList.add("cell__light");
            }
            column.prepend(cell);
        }
    }
}
fillHelpUp(arrPlay);


const helpLeft = document.createElement("div");
helpLeft.classList.add("help-left");

// заполняем левые подсказки

function fillHelpLeft (arrPlay) {
    helpLeft.innerHTML = "";
    for (let i = 0; i < arrPlay.length; i++) {
        const row = document.createElement("div");
        row.classList.add(`row`);
        helpLeft.append(row);
        for (let j = 0; j < 5; j++) {
            const cell = document.createElement("div");
            if (arrHelpLeft[i][j]) {
                cell.innerHTML = `${arrHelpLeft[i][j]}`;
            }
            else {
                cell.innerHTML = ``;
            }
            if (dark) {
                cell.classList.add("cell__light");
            }
            cell.classList.add("cell-help");
            row.prepend(cell);
        }
    }
}
fillHelpLeft(arrPlay);


const playground = document.createElement("div");
playground.classList.add("playground");

const miniature = document.createElement("div");
miniature.classList.add("miniature");

const mainColumnLeft = document.createElement("div");
mainColumnLeft.classList.add("main_column-left");
mainColumnLeft.append(miniature, helpLeft);

const mainColumnRight = document.createElement("div");
mainColumnRight.classList.add("main_column-right")
mainColumnRight.append(helpUp, playground);

main.append(playButtons, playArea, randomButton, giveUp, titleLose, bestTimeDisplay);
playButtons.append(playPause, taskName, playTimer)
playArea.append(mainColumnLeft, mainColumnRight)


// создадим модальное окно 
const blur = document.createElement("div");
blur.classList.add("blur");
main.append(blur);

const modalWin = document.createElement("div");
modalWin.classList.add("modal-win");

main.append(modalWin);


// создадим таблицу рекордов 
let arrRecord = [];
const tableRecord = document.createElement("div");
tableRecord.classList.add("modal-Record");
tableRecord.textContent = "Таблица рекордов:";
main.append(tableRecord);

wrapper.append(header, main);



// переключение темной-светлой темы
menuItemTheme.addEventListener("click", () => {
    if (dark) {
        dark = false;
    }
    else {
        dark = true;
    }
    const arrCell = document.querySelectorAll('.cell');
    const arrCellHelp = document.querySelectorAll(".cell-help");
    for (let i = 0; i < arrCellHelp.length; i++) {
        arrCellHelp[i].classList.toggle("cell__light")
    }
    for (let i = 0; i < arrCell.length; i++) {
        arrCell[i].classList.toggle("cell__light")
    }
    wrapper.classList.toggle("wrapper__light");
    body.classList.toggle("body__light");
    if(menuItemTheme.innerHTML === "Dark") {
        menuItemTheme.innerHTML = "Light"
    }
    else {
        menuItemTheme.innerHTML = "Dark";
    }
})


//заполняем игровое поле
function fillPlayground () {
    playground.innerHTML = "";
    miniature.innerHTML = "";
    for (let i = 0; i < arrPlay.length; i++) {
        const row = document.createElement("div");
        row.classList.add(`row`);
        const rowMini = document.createElement("div");
        rowMini.classList.add("row-mini");
        
        playground.append(row);
        
        miniature.append(rowMini);
        for (let j = 0; j < arrPlay[i].length; j++) {
            const cell = document.createElement("div");
            const cellMini = document.createElement("div");
            cellMini.classList.add("cell-mini");
            cell.textContent = "X";
            if (dark) {
                cell.classList.add("cell__light");
            }
            cell.classList.add("cell");
            row.append(cell);
            rowMini.append(cellMini);
            cell.dataset.y = `${i}`;
            cell.dataset.x = `${j}`;
            cellMini.dataset.y = `${i}`;
            cellMini.dataset.x = `${j}`;
        }
    }
}
fillPlayground();
// создаем копию массива задания
let arrayAnswer = []; 
// заполняем массив нолями
function nullAnswer () {
    arrayAnswer = arrPlay.map((element) => element.map((element) => element));
    for (let i = 0; i < arrayAnswer.length; i++) {
        arrayAnswer[i].fill(0);
    }
}
nullAnswer()

// пишем функцию проверки победы игрока
function checkWin (arrPlay) {
    for (let i = 0; i < arrayAnswer.length; i++) {
        for (let j = 0; j < arrayAnswer[i].length; j++) {
            if (arrayAnswer[i][j] != arrPlay[i][j]) {
                return false
            }
        }
    }
    return true;
}

// делаем секундомер
let countClick = 0;
let sec = 0;
let min = 0;
let timerActive = false;
let pausePress = false;
const secundomer = setInterval(() => {
    if (timerActive) {
        sec++;
        if (sec >= 10) {
            playTimer.textContent = `0${min}:${sec}`;
        }
        if (sec < 10) {
            playTimer.textContent = `0${min}:0${sec}`;
        } 
        if (sec >= 60) {
            min++;
            sec = 0;
            playTimer.textContent = `0${min}:0${sec}`;
        }
        if (min >= 10 && sec < 10) {
            playTimer.textContent = `${min}:0${sec}`;
        }
        if (min >= 10 && sec >= 10) {
            playTimer.textContent = `${min}:${sec}`;
        }
    }
        
        
    }, 1000);


// вешаем слушатель на каждую ячейку для левого клика и правого клика
function setTableRecord () {
    console.log(arrRecord);
    tableRecord.innerHTML = "";
    tableRecord.innerHTML = "Таблица рекордов:"
    for (let i = 0; i < arrRecord.length; i++) {
        const record = document.createElement("div");
        record.classList.add("record-item");
        record.textContent = `${arrRecord[i]}`
        tableRecord.append(record);
    }
}

function listnersPlayground () {
    const arrCell = document.querySelectorAll('.cell');
    const arrCellMini = document.querySelectorAll('.cell-mini');

for (let i = 0; i < arrCell.length; i++) {
    arrCell[i].addEventListener("click", (event) => {
        if (pausePress === false) {
            countClick++;
            if (countClick === 1) {
                timerActive = true;
            }
            playClickSound();
            event.target.classList.remove("cell-show");
            event.currentTarget.classList.toggle("cell_black");
            const x = event.currentTarget.dataset.x;
            const y = event.currentTarget.dataset.y;
    // заполнение миниатюры
            for (let i = 0; i < arrCellMini.length; i++) {
                if (arrCellMini[i].dataset.x === event.currentTarget.dataset.x && arrCellMini[i].dataset.y === event.currentTarget.dataset.y) {
                    arrCellMini[i].classList.toggle("cell-mini_black");
                }
            }
            // проверяем - была-ли нажата уже эта ячейка
            if (arrayAnswer[y][x] === 1) {
                arrayAnswer[y][x] = 0;
            }
            else {
                arrayAnswer[y][x] = 1;
            }
// Обработка победы и обновление рекордов
            if (checkWin(arrPlay)) {
                blur.classList.add("blur__show");
                modalWin.textContent = `Поздравляю, Вы победили!!!!! Ваше время: ${playTimer.textContent}c`;
                modalWin.classList.add("modal-win__show");
                tableRecord.classList.add("modal-record__show")
                timerActive = false;
                audioWin.play();
                
                // Сохранение рекорда уровня
                const currentBest = localStorage.getItem(getBestTimeKey(idTask));
                const currentTimeStr = playTimer.textContent;
                // Сравнение времени (формат mm:ss)
                if (!currentBest || currentTimeStr < currentBest) {
                    localStorage.setItem(getBestTimeKey(idTask), currentTimeStr);
                    updateBestTimeDisplay();
                }

                if (arrRecord.length < 5) {
                    const result = [`level: ${arrPlay.length}:${arrPlay.length}, ${taskName.textContent.toLowerCase()}`, `time: ${playTimer.textContent}c`]
                    arrRecord.unshift(result);
                }
                setTableRecord();
            }
        }
    })
    arrCell[i].addEventListener("contextmenu", (event) => {
        event.preventDefault();
        if (pausePress === false) {
            countClick++;
            if (countClick === 1) {
                timerActive = true;
            }
            for (let i = 0; i < arrCellMini.length; i++) {
                if (arrCellMini[i].dataset.x === event.currentTarget.dataset.x && arrCellMini[i].dataset.y === event.currentTarget.dataset.y) {
                    arrCellMini[i].classList.remove("cell-mini_black");
                }
            }
            event.currentTarget.classList.remove("cell_black");
            event.target.classList.toggle("cell-show");
            playClickSound();
        }
    })
}
}
listnersPlayground();





// 2. Починка кнопки Save и логики сохранения/загрузки
menuItemSave.addEventListener("click", () => {
    const gameState = {
        idTask,
        arrayAnswer,
        sec,
        min,
        countClick,
        timerActive,
        pausePress,
        dark,
        muted,
        playTimerText: playTimer.textContent
    };
    localStorage.setItem("nonogram_saved_game", JSON.stringify(gameState));
    menuItemSave.textContent = "Saved!";
    setTimeout(() => {
        menuItemSave.textContent = "Save";
    }, 1500);
});

// Проверка и восстановление сохраненной игры при загрузке
function loadSavedGame() {
    const saved = localStorage.getItem("nonogram_saved_game");
    if (saved) {
        try {
            const data = JSON.parse(saved);
            idTask = data.idTask;
            createPlayArr(idTask);
            arrayAnswer = data.arrayAnswer;
            sec = data.sec;
            min = data.min;
            countClick = data.countClick;
            timerActive = data.timerActive;
            pausePress = data.pausePress;
            dark = data.dark;
            muted = data.muted;
            playTimer.textContent = data.playTimerText || "00:00";

            if (dark) {
                body.classList.add("body__light");
                wrapper.classList.add("wrapper__light");
                menuItemTheme.innerHTML = "Light";
            }

            setTaskName(idTask);
            creatArrHelpUp(arrPlay);
            creatArrHelpLeft(arrPlay);
            fillHelpUp(arrPlay);
            fillHelpLeft(arrPlay);
            fillPlayground();

            // Восстановление закрашенных и крестиков на поле и в миниатюре
            const arrCell = document.querySelectorAll('.cell');
            const arrCellMini = document.querySelectorAll('.cell-mini');
            for (let y = 0; y < arrayAnswer.length; y++) {
                for (let x = 0; x < arrayAnswer[y].length; x++) {
                    if (arrayAnswer[y][x] === 1) {
                        for (let k = 0; k < arrCell.length; k++) {
                            if (arrCell[k].dataset.x == x && arrCell[k].dataset.y == y) {
                                arrCell[k].classList.add("cell_black");
                            }
                        }
                        for (let k = 0; k < arrCellMini.length; k++) {
                            if (arrCellMini[k].dataset.x == x && arrCellMini[k].dataset.y == y) {
                                arrCellMini[k].classList.add("cell-mini_black");
                            }
                        }
                    }
                }
            }

            if (pausePress) {
                playPause.classList.add("play-pause_active");
            }

            listnersPlayground();
            updateBestTimeDisplay();
        } catch (e) {
            console.error("Failed to load saved game", e);
        }
    }
}

loadSavedGame();
menuItemReplay.addEventListener ("click", () => {
    const arrCell = document.querySelectorAll('.cell');
    const arrCellMini = document.querySelectorAll('.cell-mini');
    for (let i = 0; i < arrCell.length; i++) {
        arrCell[i].classList.remove("cell_black", "cell-show");
        arrCellMini[i].classList.remove("cell-mini_black");
    };
    nullAnswer();
    pausePress = false;
    countClick = 0;
    timerActive = false;
    min = 0;
    sec = 0;
    playTimer.textContent = `00:00`;
    playPause.classList.remove("play-pause_active");
    titleLose.textContent = "";
});

// делаем кнопку паузы
playPause.addEventListener("click", () =>{
    if (countClick >= 1) {
    if (timerActive === true && countClick >= 1) {
        playPause.classList.toggle("play-pause_active");
        timerActive = false;
        pausePress = true;
    }
    else {
        timerActive = true;
        pausePress = false;
        playPause.classList.toggle("play-pause_active");
    }
}
    console.log(timerActive);
})

// делаем кнопку сдаться 
// функция поиска нужной клетки на странице
function searchCell (n, m) {
    const arrCell = document.querySelectorAll('.cell');
    const arrCellMini = document.querySelectorAll('.cell-mini');
    for (let k = 0; k < arrCell.length; k ++) {
        if (arrCell[k].dataset.x == m && arrCell[k].dataset.y == n) {
           arrCell[k].classList.add("cell_black");
           arrCellMini[k].classList.add("cell-mini_black");
        }
        else {
            arrCell[k].classList.add("cell");
           arrCellMini[k].classList.add("cell-mini");
        }
    }
}
giveUp.addEventListener("click", () => {
    const arrCell = document.querySelectorAll('.cell');
    const arrCellMini = document.querySelectorAll('.cell-mini');
    for (let i = 0; i < arrCell.length; i++) {
        arrCell[i].classList.remove("cell_black", "cell-show");
        arrCellMini[i].classList.remove("cell-mini_black");
    };
    nullAnswer();
    pausePress = true;
    countClick = 0;
    timerActive = false;
    min = 0;
    sec = 0;
    playTimer.textContent = `00:00`;
    playPause.classList.remove("play-pause_active");
    titleLose.textContent = "";
    for (let i = 0; i < arrPlay.length; i++) {
        for (let j = 0; j < arrPlay[i].length; j++) {
            if (arrPlay[i][j]) {
                searchCell(i, j);
            }
        }
    }
    titleLose.textContent = "Вы проиграли!!";
    audioLose.play();
})

// делаем кнопку переключения задания

const arrLevel = document.querySelectorAll(".level-item");

// функция поиска индекса по значению поля

function selectTask (text) {
    for (let i = 0; i < play.length; i++) {
        if (play[i].description == text) {
            
            idTask = i;
            arrPlay = play[i].task;
        }
    }
}

function selectRandomTask () {
    let rand = Math.random() * (14 + 1);
    
            idTask = Math.round(rand);
            console.log(idTask);
            arrPlay = play[idTask].task
}

for (let i = 0; i < arrLevel.length; i++) {
    arrLevel[i].addEventListener("click", (event) => {
        selectTask(event.currentTarget.textContent); // выбрали задание и сменили его
        nullAnswer();                                 // обнулили массив ответов
        creatArrHelpUp(arrPlay);
        creatArrHelpLeft(arrPlay);
        fillHelpUp(arrPlay);
        fillHelpLeft(arrPlay);
        fillPlayground();
        listnersPlayground();
        menuItemReplay.click(); // очистили что было нажато на поле
        setTaskName(idTask);
        updateBestTimeDisplay();
    })
}

// добавим действие на блюр
blur.addEventListener("click", () => {
    blur.classList.remove("blur__show");
    modalWin.classList.remove("modal-win__show");
    menuItemReplay.click();
    tableRecord.classList.remove("modal-record__show")
});
// добавим действие на рандомную игру
randomButton.addEventListener("click", (event) => {
    selectRandomTask() // выбрали задание и сменили его
    nullAnswer();                                 // обнулили массив ответов
    creatArrHelpUp(arrPlay);
    creatArrHelpLeft(arrPlay);
    fillHelpUp(arrPlay);
    fillHelpLeft(arrPlay);
    fillPlayground();
    listnersPlayground();
    menuItemReplay.click(); // очистили что было нажато на поле
    setTaskName(idTask);
    updateBestTimeDisplay();
})
}
initApp();