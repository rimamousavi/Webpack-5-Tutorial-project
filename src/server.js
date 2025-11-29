const express = require('express');
const path = require('path');
const app = express();

// ۱. تعریف پوشه استاتیک
// می‌گوییم: "هر فایلی در پوشه dist هست را به صورت مستقیم در دسترس قرار بده"
// این خط باعث می‌شود فایل‌های JS, CSS و عکس‌ها لود شوند [cite: 631]
app.use(express.static(path.resolve(__dirname, '../dist')));

// ۲. روت صفحه اصلی
// اگر کاربر آدرس '/' را زد، فایل index.html را نشان بده [cite: 607]
app.get('/', function (req, res) {
    const pathToHtmlFile = path.resolve(__dirname, '../dist/index.html');
    res.sendFile(pathToHtmlFile);
});

// ۳. روت صفحه اخبار (چون پروژه ما MPA است)
// اگر کاربر آدرس '/news' را زد، فایل news.html را نشان بده [cite: 649, 652]
app.get('/news', function (req, res) {
    const pathToHtmlFile = path.resolve(__dirname, '../dist/news.html');
    res.sendFile(pathToHtmlFile);
});

// ۴. روشن کردن سرور
app.listen(3000, function () {
    console.log('Application is running on http://localhost:3000');
});