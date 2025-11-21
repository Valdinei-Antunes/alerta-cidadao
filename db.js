const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "projetoweb"
});

db.connect((err) => {
    if (err) throw err;
    console.log("Conexão bem-sucedida!");
});

module.exports = db;
