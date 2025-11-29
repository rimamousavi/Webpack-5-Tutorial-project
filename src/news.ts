import './style.css'; 
import _ from 'lodash';

console.log(_.join(['Hello', 'Webpack'], ' '));

const title = document.createElement('h1');
title.innerText = 'اینجا صفحه اخبار است!';
title.className = 'text-4xl text-green-600 font-bold text-center mt-10';

document.body.appendChild(title);
console.log('News Page Loaded');