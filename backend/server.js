const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();


const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, 'products.db');


// Middlewares
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '..', 'public')));


// Abre DB
const db = new sqlite3.Database(DB_PATH, (err) => {
if (err) {
console.error('Erro abrindo DB:', err.message);
process.exit(1);
}
console.log('Conectado ao SQLite em', DB_PATH);
});


// API: listar produtos
app.get('/api/products', (req, res) => {
db.all('SELECT id, name, description, price, created_at FROM products ORDER BY created_at DESC', [], (err, rows) => {
if (err) return res.status(500).json({ error: err.message });
res.json(rows);
});
});


// API: adicionar produto
app.post('/api/products', (req, res) => {
const { name, description, price } = req.body;
if (!name || price == null) {
return res.status(400).json({ error: 'Campos obrigatórios: name, price' });
}


const stmt = 'INSERT INTO products (name, description, price) VALUES (?, ?, ?)';
db.run(stmt, [name, description || '', price], function(err) {
if (err) return res.status(500).json({ error: err.message });
// this.lastID contém o id inserido
db.get('SELECT id, name, description, price, created_at FROM products WHERE id = ?', [this.lastID], (err2, row) => {
if (err2) return res.status(500).json({ error: err2.message });
res.status(201).json(row);
});
});
});


// fallback: serve index.html para rotas não api (opcional)
app.get('*', (req, res) => {
res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});


app.listen(PORT, () => console.log(`Server rodando em http://localhost:${PORT}`));