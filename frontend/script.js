const API = "http://localhost:3000/produtos";

// 🔹 Listar produtos
if (document.querySelector("#tabela")) {
    fetch(API)
        .then(res => res.json())
        .then(data => {
            const tbody = document.querySelector("#tabela tbody");
            data.forEach(produto => {
                tbody.innerHTML += `
                    <tr>
                        <td>${produto.id}</td>
                        <td>${produto.nome}</td>
                        <td>R$ ${produto.preco}</td>
                        <td>${produto.descricao}</td>
                    </tr>
                `;
            });
        });
}

// 🔹 Cadastrar produto
if (document.querySelector("#form")) {
    document.querySelector("#form").addEventListener("submit", function(e) {
        e.preventDefault();

        const produto = {
            nome: document.getElementById("nome").value,
            preco: document.getElementById("preco").value,
            descricao: document.getElementById("descricao").value
        };

        fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(produto)
        })
        .then(res => res.json())
        .then(() => {
            alert("Produto cadastrado!");
            window.location.href = "index.html";
        });
    });
}