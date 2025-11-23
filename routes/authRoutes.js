const express = require("express");
const router = express.Router();
const AuthController = require("../src/controllers/AuthController");
const db = require("../db");

router.post("/login", AuthController.login);
router.post("/logout", AuthController.logout);

router.get("/me", (req, res) => {
  if (!req.session.usuarioId) {
    return res.status(401).json({ mensagem: "Não autenticado" });
  }
const sql = `
  SELECT
    u.id_usuario,
    u.nome_usuario,
    u.email_usuario,
    u.tipo_usuario,
    u.regiao_usuario,   
    r.id_regiao AS id_regiao,
    r.nome_regiao
  FROM usuarios u
  LEFT JOIN regiao_administrativa r ON u.regiao_usuario = r.id_regiao
  WHERE u.id_usuario = ?
`;

db.query(sql, [req.session.usuarioId], (err, results) => {
  if (err) return res.status(500).json({ erro: err });
  if (results.length === 0) return res.status(404).json({ mensagem: "Usuário não encontrado" });

  const usuario = results[0];
  res.json({
    id: usuario.id_usuario,
    nome: usuario.nome_usuario,
    email: usuario.email_usuario,
    tipo: usuario.tipo_usuario,
    regiaoId: usuario.regiao_usuario || usuario.id_regiao || null,
    regiao: usuario.nome_regiao || null
  });
});
});

module.exports = router;
