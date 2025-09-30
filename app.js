const express = require('express');

const app = express();
const port = 3000; // выберите любой порт

app.use(express.json());
app.use(express.static('game'));



app.get("/", (req, res) => {
  res.sendFile(__dirname + '/game/index.html');
})

// Запуск сервера
app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});