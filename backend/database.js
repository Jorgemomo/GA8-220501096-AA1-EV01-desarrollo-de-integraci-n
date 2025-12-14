const sqlite3 = require("sqlite3").verbose();

// Crear base de datos (archivo local)
const db = new sqlite3.Database("./miBD.db");

// Crear tabla si no existe
db.serialize(() => {
  db.run(`
        CREATE TABLE IF NOT EXISTS productos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            precio REAL NOT NULL
        );
    `);

  // Insertar datos iniciales solo si está vacío
  db.get("SELECT COUNT(*) as count FROM productos", (err, row) => {
    if (row.count === 0) {
      db.run(
        "INSERT INTO productos (nombre, precio) VALUES ('Laptop', 3200000)"
      );
      db.run(
        "INSERT INTO productos (nombre, precio) VALUES ('Pantalla 16pulg', 900000)"
      );
    }
  });
});

module.exports = db;
