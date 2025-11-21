class Usuario {
    constructor(id, nome, email, endereco, telefone, tipo, cpf, nascimento, foto, regiao, cep) {
        this.id = id;
        this.nome = nome;
        this.email = email;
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
