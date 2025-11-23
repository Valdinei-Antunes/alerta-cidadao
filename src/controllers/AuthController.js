const db = require("../../db");

class AuthController {
 login(req, res) {
  const { email, senha } = req.body;

  const sql = `
    SELECT u.*, r.nome_regiao
    FROM usuarios u
    LEFT JOIN regiao_administrativa r ON u.regiao_usuario = r.id_regiao
    WHERE u.email_usuario = ?
  `;

  db.query(sql, [email], (err, results) => {
    if (err) return res.status(400).json({ erro: err });
    if (results.length === 0) return res.status(401).json({ mensagem: "Email não encontrado" });

    const usuario = results[0];

    if (usuario.senha_usuario !== senha) {
      return res.status(401).json({ mensagem: "Senha incorreta" });
    }

    // SALVA NA SESSÃO — AGORA CORRETO
    req.session.usuarioId = usuario.id_usuario;
    req.session.tipo = usuario.tipo_usuario;
    req.session.regiaoId = usuario.regiao_usuario; // esta é a FK verdadeira

    // RETORNA PARA O FRONTEND
    return res.json({
      mensagem: "Login realizado com sucesso",
      id: usuario.id_usuario,
      tipo: usuario.tipo_usuario,
      regiaoId: usuario.regiao_usuario,  // <-- CORRIGIDO
      regiaoNome: usuario.nome_regiao    // opcional
    });
  });
}

  logout(req, res) {
  req.session.destroy(err => {
    if (err) {
      return res.status(500).json({ mensagem: "Erro ao encerrar sessão" });
    }
    return res.redirect("/index.html");
  });
}


}

module.exports = new AuthController();
