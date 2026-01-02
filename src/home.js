import logoImg from "./assets/logo.png";

const container = document.createElement('div');
container.classList.add('home-content');

const title = document.createElement('h1');
title.textContent = 'Chachito\'s food'

const logo = document.createElement('img');
logo.src = logoImg;
logo.classList.add('big-logo');

const subtitle = document.createElement('p');
subtitle.textContent = 'Welcome to the best dog\'s restaurant in the universe!';
subtitle.classList = 'subtitle';

const description = document.createElement('p');
description.textContent = 'We create delicious food for happy (and angry) dogs.'

container.appendChild(logo);
container.appendChild(title);
container.appendChild(subtitle);
container.appendChild(description);

export default container;