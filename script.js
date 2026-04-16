
const projetos = [
  {
    nome: "Kadu Variedades",
    descricao: "E-commerce para venda de produtos diversos, com foco em usabilidade e design moderno.",
    link: "#"
  },
  {
    nome: "Sistema de Registro Clínico",
    descricao: "Sistema web para registro rápido e organizado de informações clínicas.",
    link: "#"
  },
  {
    nome: "Sistema de Vigilância de Sanitárias",
    descricao: "Aplicação para monitoramento e controle de condições sanitárias em ambientes hospitalares.",
    link: "#"
  },

];

const container = document.getElementById("lista-projetos");

function renderizarProjetos() {
  projetos.forEach(projeto => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${projeto.nome}</h3>
      <p>${projeto.descricao}</p>
      <a href="${projeto.link}" target="_blank">Ver Projeto</a>
    `;

    container.appendChild(card);
  });
}

renderizarProjetos();
