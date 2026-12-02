const itemAdministracao = document.getElementById("itemAdministracao");
const token = localStorage.getItem("token") || sessionStorage.getItem("token");

const modalSair = document.getElementById("modalSair");
const sairConta = document.getElementById("sairConta");
const cancelarSair = document.getElementById("cancelarSair");
const confirmarSair = document.getElementById("confirmarSair");

function verificarAdministrador() {
    if (!itemAdministracao || !token) {
        itemAdministracao?.remove();
        return;
    }

    try {
        const payload = JSON.parse(atob(token.split(".")[1]));

        if (payload.tipo !== "ADMINISTRADOR") {
            itemAdministracao.remove();
        }
    } catch (erro) {
        console.error("Não foi possível verificar o usuário.", erro);
        itemAdministracao?.remove();
    }
}

document.addEventListener("DOMContentLoaded", verificarAdministrador);

sairConta?.addEventListener("click", function (event) {
    event.preventDefault();
    modalSair?.classList.add("ativo");
});

cancelarSair?.addEventListener("click", function () {
    modalSair?.classList.remove("ativo");
});

confirmarSair?.addEventListener("click", function () {
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");

    window.location.href = "/index.html";
});

modalSair?.addEventListener("click", function (event) {
    if (event.target === modalSair) {
        modalSair.classList.remove("ativo");
    }
});