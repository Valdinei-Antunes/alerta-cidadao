const db = require("../../db");

class RegiaoController {
 
  listar(req, res) {
  const { nome } = req.query;  // 🔥 filtro opcional

  let sql = "SELECT * FROM regiao_administrativa WHERE 1=1";
  const params = [];

  if (nome) {
    sql += " AND nome_regiao LIKE ?";
    params.push("%" + nome + "%");
  }

  db.query(sql, params, (err, results) => {
    if (err) return res.status(400).json({ erro: err });
    return res.json(results);
  });
}

  
  buscarPorId(req, res) {
    const { id } = req.params;
    const sql = "SELECT * FROM regiao_administrativa WHERE id_regiao = ?";
    db.query(sql, [id], (err, results) => {
      if (err) return res.status(400).json({ erro: err });
      if (results.length === 0) return res.status(404).json({ mensagem: "Região não encontrada" });
      return res.json(results[0]);
    });
  }

  
  atualizar(req, res) {
    const { id } = req.params;
    const {
      nome_regiao,
      endereco_regiao,
      cep_regiao,
      telefone_regiao,
      email_regiao
    } = req.body;

    const sql = `
      UPDATE regiao_administrativa SET
        nome_regiao = ?,
        endereco_regiao = ?,
        cep_regiao = ?,
        telefone_regiao = ?,
        email_regiao = ?
      WHERE id_regiao = ?
    `;

    const params = [
      nome_regiao,
      endereco_regiao,
      cep_regiao,
      telefone_regiao,
      email_regiao,
      id
    ];

    db.query(sql, params, (err, result) => {
      if (err) return res.status(400).json({ erro: err });
      if (result.affectedRows === 0) return res.status(404).json({ mensagem: "Região não encontrada" });
      return res.json({ mensagem: "Região atualizada com sucesso" });
    });
  }


}

module.exports = new RegiaoController();
