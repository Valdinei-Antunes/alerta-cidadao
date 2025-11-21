const express = require("express");
const path = require("path");
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static("public"));


const userRoutes = require("./routes/usuarioRoutes");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.use("/api/users", userRoutes);


app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/usuarios", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "cadastro_usuarios.html"));
});

app.listen(port, () => {
    console.log("Servidor funcionando!");
});
