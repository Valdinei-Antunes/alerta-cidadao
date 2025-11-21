document.addEventListener("DOMContentLoaded", () => {
    
    const form = document.getElementById("form-usuario");
    const listaUsuarios = document.getElementById("lista-usuarios");

    carregarUsuarios();


    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const dados = {
            nome_usuario: document.getElementById("nome_usuario").value,
            email_usuario: document.getElementById("email_usuario").value,
            telefone_usuario: document.getElementById("telefone_usuario").value,
            cpf_usuario: document.getElementById("cpf_usuario").value,
            data_nascimento_usuario: document.getElementById("data_nascimento_usuario").value
        };

        await cadastrarUsuario(dados);
        form.reset();
        carregarUsuarios();
    });

    async function cadastrarUsuario(dados) {
        await fetch("/usuarios", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });
    }

    async function carregarUsuarios() {
        const res = await fetch("/usuarios");
        const usuarios = await res.json();

        listaUsuarios.innerHTML = "";

        usuarios.forEach(user => {
            const li = document.createElement("li");
            li.innerHTML = `
                ${user.nome_usuario} - ${user.email_usuario}
                <button onclick="editarUsuario(${user.id_usuario})">Editar</button>
                <button onclick="excluirUsuario(${user.id_usuario})">Excluir</button>
            `;
            listaUsuarios.appendChild(li);
        });
    }

    window.excluirUsuario = async function(id) {
        if (!confirm("Tem certeza que deseja excluir?")) return;

        await fetch(`/usuarios/${id}`, { method: "DELETE" });
        carregarUsuarios();
    }


    window.editarUsuario = async function(id) {
        const nome = prompt("Novo nome:");
        const email = prompt("Novo email:");

        await fetch(`/usuarios/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome_usuario: nome, email_usuario: email })
        });

        carregarUsuarios();
    }

});
