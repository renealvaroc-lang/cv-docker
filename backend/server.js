const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());

const dbConfig = {
  host: "database",
  user: "root",
  password: "root",
  database: "cv_db",
  charset: 'utf8mb4',             
  collation: 'utf8mb4_unicode_ci' 
};

let db;

function connectWithRetry() {
  db = mysql.createConnection(dbConfig);

  db.connect((err) => {
    if (err) {
      console.log("MySQL no disponible, reintentando en 5 segundos...");
      setTimeout(connectWithRetry, 5000);
    } else {
      console.log("MySQL conectado correctamente");
      

      db.query("SET NAMES 'utf8mb4'", (err) => {
        if (err) console.error("Error al establecer charset:", err);
      });
    }
  });
}

connectWithRetry();

app.get("/cv", (req, res) => {

  if (!db) {
    return res.status(500).json({
      error: "Base de datos no disponible"
    });
  }

  const personaQuery = "SELECT * FROM persona LIMIT 1";
  const formacionQuery = "SELECT * FROM formacion";

  db.query(personaQuery, (err, personaResult) => {

    if (err) {
      return res.status(500).json(err);
    }

    db.query(formacionQuery, (err, formacionResult) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        persona: personaResult[0],
        formacion: formacionResult,
      });

    });

  });

});

app.listen(4000, () => {
  console.log("Servidor backend ejecutándose en puerto 4000");
});