const questions = [
  { question: "Você gosta de trabalhar com pessoas que precisam de apoio emocional?", options: [
    { text: "Sim, gosto de ouvir e orientar individualmente.", area: "Psicologia Clínica" },
    { text: "Prefiro apoiar em empresas ou equipes.", area: "Psicologia Organizacional" },
    { text: "Prefiro orientar crianças e adolescentes.", area: "Psicologia Escolar" },
    { text: "Não muito, prefiro pesquisas.", area: "Psicologia Experimental" }
  ]},
  { question: "Você se interessa por pesquisas científicas sobre comportamento humano?", options: [
    { text: "Sim, quero estudar processos mentais e comportamento.", area: "Psicologia Experimental" },
    { text: "Sim, mas aplicado à saúde ou hospitais.", area: "Psicologia da Saúde" },
    { text: "Prefiro trabalhar em empresas ou políticas sociais.", area: "Psicologia Organizacional/ Social" },
  ]},
  { question: "Você gosta de trabalhar em contextos escolares ou educacionais?", options: [
    { text: "Sim, acompanhando alunos e professores.", area: "Psicologia Escolar" },
    { text: "Prefiro aplicar testes clínicos ou terapias.", area: "Psicologia Clínica" },
    { text: "Não muito, me interesso por grupos ou organizações.", area: "Psicologia Organizacional/ Social" },
  ]},
  { question: "Você se interessa por avaliação neuropsicológica e funcionamento cerebral?", options: [
    { text: "Sim, quero investigar memória, atenção e funções cognitivas.", area: "Neuropsicologia" },
    { text: "Sim, mas focando em pacientes clínicos.", area: "Psicologia Clínica" },
    { text: "Prefiro estudos experimentais em laboratório.", area: "Psicologia Experimental" },
  ]},
  { question: "Você se sente motivado a atuar em tribunais ou perícias legais?", options: [
    { text: "Sim, quero atuar com avaliação e perícias.", area: "Psicologia Jurídica" },
    { text: "Prefiro apoio emocional ou escolar.", area: "Psicologia Clínica / Escolar" },
    { text: "Não muito, me interesso por empresas ou grupos sociais.", area: "Psicologia Organizacional / Social" },
  ]},
  { question: "Você gostaria de atuar em hospitais ou clínicas de saúde mental?", options: [
    { text: "Sim, atendendo pacientes de forma direta.", area: "Psicologia Clínica" },
    { text: "Sim, auxiliando equipes e pacientes em hospitais.", area: "Psicologia Hospitalar" },
    { text: "Não muito, prefiro contextos organizacionais ou escolares.", area: "Psicologia Organizacional / Escolar" },
  ]},
  { question: "Você se interessa por comportamento humano no esporte?", options: [
    { text: "Sim, quero melhorar desempenho de atletas.", area: "Psicologia do Esporte" },
    { text: "Não muito, prefiro clínica ou escolar.", area: "Psicologia Clínica / Escolar" },
    { text: "Prefiro estudar comportamento em empresas ou grupos.", area: "Psicologia Organizacional / Social" },
  ]},
  { question: "Você gosta de trabalhar com orientação de trânsito e comportamento de motoristas?", options: [
    { text: "Sim, quero atuar com prevenção e avaliação de condutores.", area: "Psicologia do Trânsito" },
    { text: "Não muito, prefiro clínica ou escolar.", area: "Psicologia Clínica / Escolar" },
    { text: "Prefiro pesquisas ou empresas.", area: "Psicologia Experimental / Organizacional" },
  ]},
  { question: "Você gosta de analisar relações sociais e coletivas?", options: [
    { text: "Sim, me interesso por comportamento de grupos e políticas públicas.", area: "Psicologia Social" },
    { text: "Prefiro avaliar indivíduos de forma clínica.", area: "Psicologia Clínica" },
    { text: "Prefiro acompanhar desempenho de equipes e empresas.", area: "Psicologia Organizacional" },
  ]},
  { question: "Você gosta de aplicar testes e avaliações psicológicas?", options: [
    { text: "Sim, na clínica ou hospitalar.", area: "Psicologia Clínica / Hospitalar" },
    { text: "Sim, em escolas ou orientação vocacional.", area: "Psicologia Escolar / Educacional" },
    { text: "Sim, em empresas ou grupos sociais.", area: "Psicologia Organizacional / Social" },
  ]},
  { question: "Você se sente motivado a trabalhar com prevenção e promoção da saúde?", options: [
    { text: "Sim, em hospitais ou programas de saúde.", area: "Psicologia da Saúde" },
    { text: "Prefiro atuar em empresas ou organizações.", area: "Psicologia Organizacional / Social" },
    { text: "Prefiro clínica individual.", area: "Psicologia Clínica" },
  ]}
];

let currentQuestion = 0;
let scores = {};

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultSection = document.getElementById("result");
const quizSection = document.getElementById("quiz");
const topAreasEl = document.getElementById("topAreas");

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option.text;
    btn.classList.add("option-btn");
    btn.onclick = () => selectOption(option.area);
    optionsEl.appendChild(btn);
  });
}

function selectOption(area) {
  // Permitir várias áreas por resposta
  area.split("/").forEach(a => {
    scores[a] = (scores[a] || 0) + 1;
  });
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
  const sortedAreas = Object.entries(scores).sort((a,b) => b[1]-a[1]);
  topAreasEl.innerHTML = "";
  sortedAreas.slice(0,3).forEach(([area, score]) => {
    const li = document.createElement("li");
    li.textContent = `${area} - Compatibilidade: ${score} ponto(s)`;
    topAreasEl.appendChild(li);
  });
}

loadQuestion();
