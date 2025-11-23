class Usuario {
    constructor(id, nome, email, senha, endereco, telefone, tipo, cpf, nascimento, foto, regiao, cep) {
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.senha = senha;
        this.endereco = endereco;
        this.telefone = telefone;
        this.tipo = tipo;
        this.cpf = cpf;
        this.nascimento = nascimento;
        this.foto = foto;
        this.regiao = regiao;
        this.cep = cep;
    }
}

module.exports = Usuario;
