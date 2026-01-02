const container = document.createElement('div');

const title = document.createElement('h1');
title.textContent = 'About'

const description = document.createElement('p');
description.textContent = 'Chachito\'s food is a restaurant created by Chahito in 2025. It is the result of 5 years of investigating and tasting human food.'

container.appendChild(title);
container.appendChild(description);

export default container;