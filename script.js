
const projetos = [
  {
    nome: "Sistema de Triagem Inteligente",
    descricao: "Aplicação que auxilia na classificação de risco de pacientes usando regras automatizadas.",
    link: "#"
  },
  {
    nome: "Prontuário Eletrônico Simplificado",
    descricao: "Sistema web para registro rápido e organizado de informações clínicas.",
    link: "#"
  },
  {
    nome: "App de Monitoramento de Pacientes",
    descricao: "Plataforma para acompanhar sinais vitais e alertar equipes médicas em tempo real.",
    link: "#"
  },
  {
    nome: "Agenda de Plantões",
    descricao: "Sistema para organização de escalas de enfermagem de forma simples e eficiente.",
    link: "#"
  },
  {
    nome: "Controle de Medicamentos",
    descricao: "Aplicação para gerenciar horários e dosagens de medicamentos dos pacientes.",
    link: "#"
  }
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
