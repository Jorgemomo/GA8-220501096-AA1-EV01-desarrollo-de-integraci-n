const express = require("express");
const cors = require("cors");
const db = require("./database");
const port = 5500;

const app = express();
app.use(cors());
app.use(express.json());

// Obtener productos
app.get("/e-commerce/productos", (req, res) => {
  db.all("SELECT * FROM productos", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Agregar producto
app.post("/e-commerce/productos", (req, res) => {
  const { nombre, precio } = req.body;

  db.run(
    "INSERT INTO productos (nombre, precio) VALUES (?, ?)",
    [nombre, precio],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      res.json({ id: this.lastID, nombre, precio });
    }
  );
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
