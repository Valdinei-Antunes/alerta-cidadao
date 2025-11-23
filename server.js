const express = require("express");
const path = require("path");
const session = require("express-session");

const app = express();
const port = 3000;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(session({
  secret: "senha",
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } 
}));


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.use(express.static(path.join(__dirname, "public")));

const userRoutes = require("./routes/usuarioRoutes");
app.use("/api/users", userRoutes);

const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);


const regiaoRoutes = require("./routes/RegiaoRoutes");
app.use("/api/regioes", regiaoRoutes);


const denunciaRoutes = require("./routes/DenunciaRoutes");
app.use("/api/denuncias", denunciaRoutes);


app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});


app.get("/usuarios", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "cadastro_usuarios.html"));
});

app.get("/usuarios/editar", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "editar_usuario.html"));
});

app.get("/denuncias/cadastrar", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "cadastro_denuncia.html"));
});


app.get("/denuncias/editar", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "editar_denuncia.html"));
});

app.listen(port, () => {
  console.log(`Servidor funcionando na porta ${port}`);
});

module.exports = app;
