// Функция для создания заголовка страницы
function createHeader() {
    const header = document.createElement("header");
    header.innerHTML = "<h1>Добро пожаловать!</h1>";
    document.body.appendChild(header);
}

// Вызов функции для создания заголовка
createHeader();


// Функция для создания подвала страницы
function createFooter() {
    const footer = document.createElement("footer");
    footer.innerHTML = "<p>2025 Все права защищены</p>";
    document.body.appendChild(footer);
}

// Вызов функции для создания подвала
createFooter();


function createMain() {
    const main = document.createElement("main");
    main.appendChild(createImgBlock("Это кот 1", "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/A-Cat.jpg/2560px-A-Cat.jpg"));

}


 createMain();