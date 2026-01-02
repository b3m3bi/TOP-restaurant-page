import chikenImg from "./assets/chiken.png";
import cookieImg from "./assets/cookie.png";
import nuggetImg from "./assets/nugget.png";

function createMenuItem(name, description, imgImport){
    const container = document.createElement("div");
    container.className = "menu-item";


    const itemTitle = document.createElement("h3");
    itemTitle.textContent = name;
    const itemDescription = document.createElement("p");
    itemDescription.textContent = description;


    const img = document.createElement("img");
    img.src = imgImport;

    container.appendChild(img);
    container.appendChild(itemTitle);
    container.appendChild(itemDescription);

    return container
}

const itemNames = [
    "Chicken", 
    "Cookies",
    "Nuggets"
];
const itemDescriptions = [
    "Delicious roasted chicken with potatos.", 
    "Orange crunchy cookies",
    "Crunchy chicken nuggets"
]

const itemImgs = [chikenImg, cookieImg, nuggetImg]

const menuContainer = document.createElement("div");
const title = document.createElement('h1');
title.textContent = "Menu";

menuContainer.appendChild(title);

for (let i = 0; i < itemNames.length; i++){
    menuContainer.appendChild(createMenuItem(itemNames[i], itemDescriptions[i], itemImgs[i]));
}


export default menuContainer;