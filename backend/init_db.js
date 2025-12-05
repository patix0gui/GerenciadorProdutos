// Cria o arquivo SQLite e a tabela products (execute uma vez)
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./products.db');


db.serialize(() => {
db.run(`
CREATE TABLE IF NOT EXISTS products (
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT NOT NULL,
description TEXT,
price REAL NOT NULL CHECK(price >= 0),
created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);


// Inserir alguns produtos de exemplo
const stmt = db.prepare("INSERT INTO products (name, description, price) VALUES (?, ?, ?)");
stmt.run("Cadeira Gamer", "Confortável, com apoio de braço", 899.90);
stmt.run("Teclado Mecânico", "Switches azuis, retroiluminação", 249.00);
stmt.finalize();
});


db.close(() => console.log('DB inicializada em ./products.db'));