const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

// Configurar o body-parser para lidar com dados de formulário
app.use(bodyParser.urlencoded({ extended: true }));

// Conectar ao banco de dados SQLite
let db = new sqlite3.Database(':memory:');

db.serialize(() => {
  db.run("CREATE TABLE users (name TEXT, email TEXT)");

  // Inserir dados de teste
  db.run("INSERT INTO users (name, email) VALUES ('Alice', 'alice@example.com')");
  db.run("INSERT INTO users (name, email) VALUES ('Bob', 'bob@example.com')");
});

// Servir arquivos estáticos (HTML, CSS, JS)
app.use(express.static('public'));

// Rota para listar todos os usuários
app.get('/users', (req, res) => {
  db.all("SELECT * FROM users", [], (err, rows) => {
    if (err) {
      throw err;
    }
    res.json(rows);
  });
});

// Rota para adicionar um novo usuário
app.post('/add-user', (req, res) => {
  const { name, email } = req.body;
  db.run(`INSERT INTO users (name, email) VALUES (?, ?)`, [name, email], function(err) {
    if (err) {
      return console.log(err.message);
    }
    res.redirect('/');
  });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
