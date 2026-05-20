
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

let teams = [];
let tournaments = [
  { id: 1, name: "Футбольная лига", date: "2026-06-20" },
  { id: 2, name: "Шахматный турнир", date: "2026-07-05" },
  { id: 3, name: "Киберспортивный кубок", date: "2026-07-15" }
];

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/index.html'));
});

app.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/register.html'));
});

app.post('/register', (req, res) => {
  const { team, school, captain, tournament } = req.body;

  teams.push({
    team,
    school,
    captain,
    tournament
  });

  res.redirect('/teams');
});

app.get('/teams', (req, res) => {
  let html = `
  <html>
  <head>
    <title>Команды</title>
    <link rel="stylesheet" href="/style.css">
  </head>
  <body>
  <header>
    <h1>Зарегистрированные команды</h1>
    <a href="/">Главная</a>
  </header>

  <div class="container">
  <table>
  <tr>
    <th>Команда</th>
    <th>Школа</th>
    <th>Капитан</th>
    <th>Турнир</th>
  </tr>
  `;

  teams.forEach(t => {
    html += `
    <tr>
      <td>${t.team}</td>
      <td>${t.school}</td>
      <td>${t.captain}</td>
      <td>${t.tournament}</td>
    </tr>
    `;
  });

  html += `
  </table>
  </div>
  </body>
  </html>
  `;

  res.send(html);
});

app.listen(PORT, () => {
  console.log(`Server started: http://localhost:${PORT}`);
});
