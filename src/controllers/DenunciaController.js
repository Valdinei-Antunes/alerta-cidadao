const db = require("../../db");

class DenunciaController {

  criar(req, res) {
    const { fk_id_usuario, fk_id_regiao, tipo_denuncia, descricao_denuncia, foto_denuncia } = req.body;

    if (!fk_id_usuario || !fk_id_regiao) {
      return res.status(400).json({ erro: "Usuário ou região não informados" });
    }

    const sql = `
      INSERT INTO denuncia 
      (fk_id_usuario, fk_id_regiao, tipo_denuncia, descricao_denuncia, foto_denuncia)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [fk_id_usuario, fk_id_regiao, tipo_denuncia, descricao_denuncia, foto_denuncia],
      (err, result) => {
        if (err) return res.status(400).json({ erro: err });
        return res.json({ mensagem: "Denúncia cadastrada com sucesso", id_denuncia: result.insertId });
      }
    );
  }

  listar(req, res) {
  try {
    const { usuarioId, regiaoId, tipo, nomeRegiao } = req.query;

    console.log("📌 Parâmetros recebidos em /api/denuncias:", req.query);

    
    let sql = `
      SELECT 
        d.*, 
        u.nome_usuario, 
        r.nome_regiao
      FROM denuncia d
      LEFT JOIN usuarios u ON d.fk_id_usuario = u.id_usuario
      LEFT JOIN regiao_administrativa r ON d.fk_id_regiao = r.id_regiao
      WHERE 1 = 1
    `;

    const params = [];


    if (tipo === "comum" && usuarioId) {
      sql += ` AND d.fk_id_usuario = ?`;
      params.push(usuarioId);
    }

   
    else if (tipo === "admin" && regiaoId) {
      sql += ` AND d.fk_id_regiao = ?`;
      params.push(regiaoId);
    }

    if (tipo === "superadmin") {
      if (nomeRegiao && nomeRegiao.trim() !== "") {
        sql += ` AND r.nome_regiao LIKE ?`;
        params.push(`%${nomeRegiao.trim()}%`);
      }
    }

    console.log("📌 SQL final:", sql);
    console.log("📌 Params:", params);

    db.query(sql, params, (err, results) => {
      if (err) {
        console.error("❌ Erro ao executar SQL:", err);
        return res.status(500).json({ erro: "Erro interno ao buscar denúncias." });
      }

      return res.json(results);
    });

  } catch (e) {
    console.error(" Erro inesperado:", e);
    return res.status(500).json({ erro: "Erro inesperado no servidor." });
  }
}


  buscarPorId(req, res) {
    const { id } = req.params;

    const sql = `
      SELECT d.*, u.nome_usuario, r.nome_regiao
      FROM denuncia d
      JOIN usuarios u ON d.fk_id_usuario = u.id_usuario
      JOIN regiao_administrativa r ON d.fk_id_regiao = r.id_regiao
      WHERE d.id_denuncia = ?
    `;

    db.query(sql, [id], (err, results) => {
      if (err) return res.status(400).json({ erro: err });
      if (results.length === 0)
        return res.status(404).json({ mensagem: "Denúncia não encontrada" });

      return res.json(results[0]);
    });
  }



  atualizar(req, res) {
    const { id } = req.params;
    const { tipo_denuncia, descricao_denuncia, status_denuncia, foto_denuncia } = req.body;

    const sql = `
      UPDATE denuncia
      SET tipo_denuncia = ?, descricao_denuncia = ?, status_denuncia = ?, foto_denuncia = ?
      WHERE id_denuncia = ?
    `;

    db.query(sql, [tipo_denuncia, descricao_denuncia, status_denuncia, foto_denuncia, id],
      (err, result) => {
        if (err) return res.status(400).json({ erro: err });
        if (result.affectedRows === 0)
          return res.status(404).json({ mensagem: "Denúncia não encontrada" });

        return res.json({ mensagem: "Denúncia atualizada com sucesso" });
      }
    );
  }



  responder(req, res) {
    const { id } = req.params;
    const { resposta } = req.body;

    if (!resposta) {
      return res.status(400).json({ erro: "A resposta não pode estar vazia." });
    }

    const sql = `
      UPDATE denuncia
      SET resposta_denuncia = ?, status_denuncia = 'finalizada'
      WHERE id_denuncia = ?
    `;

    db.query(sql, [resposta, id], (err, result) => {
      if (err) return res.status(400).json({ erro: err });

      if (result.affectedRows === 0)
        return res.status(404).json({ mensagem: "Denúncia não encontrada" });

      return res.json({ mensagem: "Resposta registrada com sucesso!" });
    });
  }





  excluir(req, res) {
    const { id } = req.params;

    const sql = "DELETE FROM denuncia WHERE id_denuncia = ?";

    db.query(sql, [id], (err, result) => {
      if (err) return res.status(400).json({ erro: err });
      if (result.affectedRows === 0)
        return res.status(404).json({ mensagem: "Denúncia não encontrada" });

      return res.json({ mensagem: "Denúncia excluída com sucesso" });
    });
  }


}



module.exports = new DenunciaController();
