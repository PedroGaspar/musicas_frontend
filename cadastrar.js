
const urlBackend = "https://musicasbackend-psi.vercel.app";

const inputTitulo = document.getElementById("titulo");
const inputArtista = document.getElementById("artista");
const inputGenero = document.getElementById("genero");
const inputAno = document.getElementById("ano");
const inputDuracao = document.getElementById("duracao");

const botaoCadastrar = document.getElementById("botaoCadastrar");

async function cadastrarMusica() {
    const musica = {
        titulo: inputTitulo.value,
        artista: inputArtista.value,
        genero: inputGenero.value,
        ano: Number(inputAno.value),
        duracao: Number(inputDuracao.value)
    };

    try {
        const resposta = await fetch(`${urlBackend}/cadastrar`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(musica)
        });

        const resultado = await resposta.text();

        console.log("Status:", resposta.status);
        console.log("Resposta do servidor:", resultado);

        if (!resposta.ok) {
            throw new Error(resultado || "Erro ao cadastrar música!");
        }

        alert("Música cadastrada com sucesso!");
        window.location.href = "index.html";

    } catch (error) {
        console.error("Erro no cadastro:", error);
        alert("Erro ao cadastrar: " + error.message);
    }
}

botaoCadastrar.addEventListener("click", cadastrarMusica);
