
import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css'; // استایل‌ها و فونت‌ها

// یک کامپوننت ساده با استایل Tailwind
const App = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-5xl font-bold text-blue-600 mb-4">
                سلام React + Webpack! 🚀
            </h1>
            <p className="text-xl text-gray-700 font-thin">
                این پروژه با تایپ‌اسکریپت و فونت ایران‌یکان ساخته شده است.
            </p>
            <button className="mt-8 px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition">
                دکمه تستی
            </button>
        </div>
    );
};

// پیدا کردن دیو root (که در فایل template.html ساخته بودیم)
const container = document.getElementById('root');

if (container) {
    const root = createRoot(container);
    root.render(<App />);
} else {
    console.error('Root element not found!');
}

// import './style.css';
// import helloWorld from './hello-world';
// import myImage from './kiwi.jpg';
// import _ from 'lodash';
// import $ from 'jquery';

// console.log(_.join(['Hello', 'Webpack'], ' '));
// helloWorld();

// const imgElement=document.createElement('img');
// imgElement.src=myImage;
// document.body.appendChild(imgElement);

// const div = document.createElement('div');
// div.innerText = 'تست تیل‌ویند در وب‌پک!';
// div.className = 'p-10 bg-blue-500 text-white text-2xl font-bold rounded-lg text-center';

// document.body.appendChild(div);



// // ۲. استفاده از آن (خیلی کوتاه‌تر از روش قبلی)
// const newDiv = $('<div>'); // ساختن دیو
// newDiv.text('این متن با jQuery و Webpack ساخته شده است!'); // نوشتن متن
// newDiv.addClass('text-center text-purple-600 font-bold text-3xl mt-5'); // کلاس‌های Tailwind

// // ۳. چسباندن به بادی
// $('body').append(newDiv);