const db = require("../../db");

class UsuarioController {

    cadastrar(req, res) {
        const { 
            nome_usuario,
            email_usuario,
            senha_usuario,
            endereco_usuario,
            telefone_usuario,
            tipo_usuario,
            cpf_usuario,
            data_nascimento_usuario,
            regiao_usuario,
            cep_usuario
        } = req.body;

       const sql = `
    INSERT INTO usuarios 
    (nome_usuario, email_usuario, senha_usuario, endereco_usuario, telefone_usuario, tipo_usuario, 
     cpf_usuario, data_nascimento_usuario, regiao_usuario, cep_usuario)
    VALUES (?, ?, ?, ?, ?, 'comum', ?, ?, ?, ?)
`;

const params = [
    nome_usuario,
    email_usuario,
    senha_usuario,
    endereco_usuario,
    telefone_usuario,
    cpf_usuario,
    data_nascimento_usuario,
    regiao_usuario,
    cep_usuario
];


        db.query(sql, params, (err, result) => {
            if (err) return res.status(400).json({ erro: err });

            return res.status(201).json({
                mensagem: "Usuário cadastrado",
                id: result.insertId
            });
        });
    }

listar(req, res) {
    const { email } = req.query;

    // Se houver filtro de email
    if (email) {
        const sql = "SELECT * FROM usuarios WHERE email_usuario LIKE ?";
        db.query(sql, [`%${email}%`], (err, results) => {
            if (err) return res.status(400).json({ erro: err });
            return res.json(results);
        });
        return;
    }

    // Caso sem filtro
    const sql = "SELECT * FROM usuarios";
    db.query(sql, (err, results) => {
        if (err) return res.status(400).json({ erro: err });
        return res.json(results);
    });
}

    buscarPorId(req, res) {
        const { id } = req.params;
        const sql = "SELECT * FROM usuarios WHERE id_usuario = ?";
        db.query(sql, [id], (err, results) => {
            if (err) return res.status(400).json({ erro: err });
            if (results.length === 0) return res.status(404).json({ mensagem: "Usuário não encontrado" });
            return res.json(results[0]);
        });
    }

    atualizar(req, res) {
        const { id } = req.params;
        const { 
            nome_usuario,
            email_usuario,
            senha_usuario,
            endereco_usuario,
            telefone_usuario,
            cpf_usuario,
            data_nascimento_usuario,
            regiao_usuario,
            cep_usuario
        } = req.body;

        const sql = `
            UPDATE usuarios SET 
            nome_usuario = ?, email_usuario = ?, senha_usuario = ?, endereco_usuario = ?, telefone_usuario = ?,
            cpf_usuario = ?, data_nascimento_usuario = ?, regiao_usuario = ?, cep_usuario = ?
            WHERE id_usuario = ?
        `;

        const params = [
            nome_usuario,
            email_usuario,
            senha_usuario,
            endereco_usuario,
            telefone_usuario,
            cpf_usuario,
            data_nascimento_usuario,
            regiao_usuario,
            cep_usuario,
            id
        ];

        db.query(sql, params, (err, result) => {
            if (err) return res.status(400).json({ erro: err });
            if (result.affectedRows === 0) return res.status(404).json({ mensagem: "Usuário não encontrado" });
            return res.json({ mensagem: "Usuário atualizado com sucesso" });
        });
    }

    deletar(req, res) {
        const { id } = req.params;
        const sql = "DELETE FROM usuarios WHERE id_usuario = ?";
        db.query(sql, [id], (err, result) => {
            if (err) return res.status(400).json({ erro: err });
            if (result.affectedRows === 0) return res.status(404).json({ mensagem: "Usuário não encontrado" });
            return res.json({ mensagem: "Usuário deletado com sucesso" });
        });
    }
}

module.exports = new UsuarioController();
