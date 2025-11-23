
CREATE TABLE regiao_administrativa (
    id_regiao INT AUTO_INCREMENT PRIMARY KEY,
    nome_regiao VARCHAR(150) NOT NULL,
    endereco_regiao VARCHAR(200),
    cep_regiao CHAR(8),
    telefone_regiao VARCHAR(20),
    email_regiao VARCHAR(150)
);

CREATE TABLE usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nome_usuario VARCHAR(150) NOT NULL,
    email_usuario VARCHAR(150) UNIQUE NOT NULL,
    senha_usuario VARCHAR(100) NOT NULL,
    endereco_usuario VARCHAR(200),
    telefone_usuario VARCHAR(20),
    tipo_usuario ENUM('comum','admin','superadmin') DEFAULT 'comum',
    cpf_usuario CHAR(11) UNIQUE,
    data_nascimento_usuario DATE,
    regiao_usuario INT,
    cep_usuario CHAR(8),
    FOREIGN KEY (regiao_usuario) REFERENCES regiao_administrativa(id_regiao)
);

CREATE TABLE denuncia (
    id_denuncia INT AUTO_INCREMENT PRIMARY KEY,
    fk_id_usuario INT NOT NULL,
    fk_id_regiao INT NOT NULL,
    tipo_denuncia VARCHAR(100) NOT NULL,
    descricao_denuncia TEXT NOT NULL,
    data_denuncia TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status_denuncia VARCHAR(30) DEFAULT 'aberta',
    resposta_denuncia TEXT NOT NULL, 
    foto_denuncia TEXT,
    FOREIGN KEY (fk_id_usuario) REFERENCES usuarios(id_usuario),
    FOREIGN KEY (fk_id_regiao) REFERENCES regiao_administrativa(id_regiao)
);
