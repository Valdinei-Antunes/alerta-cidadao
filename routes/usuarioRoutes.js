const express = require("express");
const router = express.Router();

const UsuarioController = require("../src/controllers/UsuarioController");
router.post("/", (req, res) => UsuarioController.cadastrar(req, res));
router.get("/", (req, res) => UsuarioController.listar(req, res));
router.put("/:id", (req, res) => UsuarioController.atualizar(req, res));
router.delete("/:id", (req, res) => UsuarioController.deletar(req, res));
router.post("/login", (req, res) => UsuarioController.login(req, res));

module.exports = router;
