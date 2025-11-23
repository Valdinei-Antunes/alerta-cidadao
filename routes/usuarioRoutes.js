const express = require("express");
const router = express.Router();
const UsuarioController = require("../src/controllers/UsuarioController");

router.post("/", UsuarioController.cadastrar);
router.get("/", UsuarioController.listar);
router.get("/:id", UsuarioController.buscarPorId);
router.put("/:id", UsuarioController.atualizar);
router.delete("/:id", UsuarioController.deletar);

module.exports = router;
