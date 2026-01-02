import "./styles.css";
import homePageElement from "./home.js";
import menuPageElement from "./menu.js";
import aboutPageElement from "./about.js";


const btns = document.querySelectorAll("button");
const content = document.querySelector("div#content");
const homeBtn = document.querySelector("button#home");
const menuBtn = document.querySelector("button#menu");
const aboutBtn = document.querySelector("button#about");


function renderPage(pageElement, btnElement){
    content.innerHTML = ""
    content.appendChild(pageElement);

    for (let btn of btns){
        btn.classList = '';
    }
    btnElement.classList.add('selected');
}

homeBtn.addEventListener('click', () => renderPage(homePageElement, homeBtn));
menuBtn.addEventListener('click', () => renderPage(menuPageElement, menuBtn));
aboutBtn.addEventListener('click', () => renderPage(aboutPageElement, aboutBtn));

homeBtn.click();
