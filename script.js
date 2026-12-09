// Mostra a seção de projetos (com animação) e rola até ela
function mostrarProjetos() {
    var secao = document.getElementById("projetos");

    secao.classList.remove("escondido");
    secao.classList.add("aparecer");

    secao.scrollIntoView({ behavior: "smooth" });
}