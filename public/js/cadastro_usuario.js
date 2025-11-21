document.getElementById("formUsuario").addEventListener("submit", async (e) => {
    e.preventDefault();

    const dados = {
        nome_usuario: document.getElementById("nome_usuario").value,
        email_usuario: document.getElementById("email_usuario").value,
        endereco_usuario: document.getElementById("endereco_usuario").value,
        telefone_usuario: document.getElementById("telefone_usuario").value,
        tipo_usuario: document.getElementById("tipo_usuario").value,
        cpf_usuario: document.getElementById("cpf_usuario").value,
        data_nascimento_usuario: document.getElementById("data_nascimento_usuario").value,
        regiao_usuario: document.getElementById("regiao_usuario").value,
        cep_usuario: document.getElementById("cep_usuario").value
    };

    try {
        const response = await fetch("http://localhost:3000/api/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });

        const resultado = await response.json();

        document.getElementById("mensagem").textContent = resultado.mensagem || resultado.error;
        document.getElementById("mensagem").style.color = response.ok ? "green" : "red";

        if (response.ok) {
            document.getElementById("formUsuario").reset();
        }

    } catch (error) {
        document.getElementById("mensagem").textContent = "Erro ao conectar ao servidor.";
        document.getElementById("mensagem").style.color = "red";
    }
});
