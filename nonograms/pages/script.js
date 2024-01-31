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
headerButtonsMute.addEventListener("click", (ev) => {
    ev.currentTarget.classList.toggle("header_buttons__up");
})

headerMenu.append(menuItemSelect, menuItemReplay, menuItemSave, menuItemTheme);
navMenu.append(headerMenu);
header.append(headerTitle, navMenu, headerButtons);

const test = document.createElement("div");
test.classList.add("test");
main.append(test);



menuItemTheme.addEventListener("click", () => {
    wrapper.classList.toggle("wrapper__light");
    body.classList.toggle("body__light");
    test.classList.toggle("test__light");
    if(menuItemTheme.innerHTML === "Dark") {
        menuItemTheme.innerHTML = "Light"
    }
    else {
        menuItemTheme.innerHTML = "Dark";
    }
})