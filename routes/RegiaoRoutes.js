const express = require("express");
const router = express.Router();
const RegiaoController = require("../src/controllers/RegiaoController");

router.get("/", RegiaoController.listar);
router.get("/:id", RegiaoController.buscarPorId);
router.put("/:id", RegiaoController.atualizar);


module.exports = router;
