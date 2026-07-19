// ======================================================
// PROJETO DE REVISÃO JAVASCRIPT
// Versão didática para construir com os alunos
// ======================================================


// ======================================================
// PARTE 1 - DESCOBRIR O TAMANHO DA TELA
// ======================================================
// Antes de criar o comportamento do menu, precisamos saber:
// a tela está em tamanho de celular/tablet ou desktop?
//
// Criamos uma função que retorna true ou false.
// Se a largura da tela for menor ou igual a 980px,
// vamos considerar que estamos no modo mobile.
// ======================================================

function isMobile() {
  return window.innerWidth <= 980;
}

// ======================================================
// PARTE 2 - MENU LATERAL
// ======================================================
// Agora vamos trabalhar somente com os elementos que fazem
// o menu funcionar.
// Não precisamos pegar todos os elementos da página ainda.
// Apenas os que serão usados nesta etapa.
// ======================================================

// Seleciona o menu lateral
const sidebar = document.getElementById("sidebar");

// Seleciona a área principal do conteúdo
const content = document.getElementById("content");

// Seleciona o botão que abre/fecha o menu
const menuToggleBtn = document.getElementById("menuToggleBtn");

// Seleciona o botão de fechar que aparece dentro do menu no mobile
const closeSidebarBtn = document.getElementById("closeSidebarBtn");

// Seleciona o overlay escuro do fundo
const overlay = document.getElementById("overlay");

// ------------------------------------------------------
// FUNÇÕES DO MENU NO MOBILE
// ------------------------------------------------------
// No mobile, o menu entra e sai da lateral.
// Também mostramos um fundo escuro e travamos a rolagem.
// ------------------------------------------------------

function openSidebarMobile() {
  // Adiciona a classe que mostra o menu
  sidebar.classList.add("open");

  // Mostra o overlay
  overlay.classList.add("show");

  // Impede a rolagem da página enquanto o menu estiver aberto
  document.body.classList.add("no-scroll");
}

function closeSidebarMobile() {
  // Remove a classe que mostra o menu
  sidebar.classList.remove("open");

  // Esconde o overlay
  overlay.classList.remove("show");

  // Libera a rolagem da página
  document.body.classList.remove("no-scroll");
}

// ------------------------------------------------------
// FUNÇÃO DO MENU NO DESKTOP
// ------------------------------------------------------
// No desktop, o menu não "entra e sai" da tela.
// Ele apenas recolhe e expande.
// ------------------------------------------------------

function toggleSidebarDesktop() {
  // Recolhe ou expande o menu
  sidebar.classList.toggle("collapsed");

  // Ajusta o conteúdo principal para ocupar mais espaço
  content.classList.toggle("expanded");
}

// ------------------------------------------------------
// FUNÇÃO PRINCIPAL DO BOTÃO DO MENU
// ------------------------------------------------------
// Aqui decidimos:
// - se estiver no mobile -> abre/fecha o menu lateral
// - se estiver no desktop -> recolhe/expande o menu
// ------------------------------------------------------

function handleMenuToggle() {
  if (isMobile()) {
    // Se já estiver aberto, fecha
    if (sidebar.classList.contains("open")) {
      closeSidebarMobile();
    } else {
      // Se estiver fechado, abre
      openSidebarMobile();
    }
  } else {
    // No desktop, alterna entre recolhido e expandido
    toggleSidebarDesktop();
  }
}

// ------------------------------------------------------
// EVENTOS DO MENU
// ------------------------------------------------------

// Quando clicar no botão principal do menu
menuToggleBtn.addEventListener("click", handleMenuToggle);

// Quando clicar no botão de fechar dentro do menu
closeSidebarBtn.addEventListener("click", closeSidebarMobile);

// Quando clicar no fundo escuro
overlay.addEventListener("click", closeSidebarMobile);

// ======================================================
// PARTE 3 - LINKS DO MENU
// ======================================================
// Agora vamos melhorar a navegação do menu.
// Quando o usuário clicar em um link:
// - ele recebe a classe active
// - os outros perdem a classe active
// - no mobile, o menu fecha depois do clique
// ======================================================

// Seleciona todos os links do menu
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    // Remove a classe active de todos os links
    navLinks.forEach(function (item) {
      item.classList.remove("active");
    });

    // Adiciona a classe active apenas no link clicado
    link.classList.add("active");

    // Se estiver no mobile, fecha o menu após o clique
    if (isMobile()) {
      closeSidebarMobile();
    }
  });
});

// ======================================================
// PARTE 4 - AJUSTE QUANDO A TELA MUDA DE TAMANHO
// ======================================================
// Se o usuário diminuir ou aumentar a janela,
// precisamos garantir que o menu continue se comportando bem.
// Exemplo:
// - se estava recolhido no desktop e virou mobile,
//   não queremos que ele fique "quebrado".
// ======================================================

window.addEventListener("resize", function () {
  if (isMobile()) {
    // Remove estados do desktop ao entrar no mobile
    sidebar.classList.remove("collapsed");
    content.classList.remove("expanded");

    // Garante que o menu fique fechado no mobile
    closeSidebarMobile();
  } else {
    // Ao voltar para desktop, garante que o menu mobile esteja fechado
    closeSidebarMobile();
  }
});

// ======================================================
// PARTE 5 - MODAL
// ======================================================
// Agora vamos trabalhar na janela modal.
// Primeiro selecionamos apenas os elementos do modal.
// ======================================================

// Botão principal do topo que abre o modal geral
const openGeneralModalBtn = document.getElementById("openGeneralModalBtn");

// Estrutura principal do modal
const modal = document.getElementById("modal");

// Elementos internos do modal
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");

// Botões de fechar
const closeModalBtn = document.getElementById("closeModalBtn");
const closeModalFooterBtn = document.getElementById("closeModalFooterBtn");

// ------------------------------------------------------
// FUNÇÃO PARA ABRIR O MODAL
// ------------------------------------------------------
// Recebe dois parâmetros:
// - title -> título que será mostrado
// - text -> texto que será mostrado
// ------------------------------------------------------

function openModal(title, text) {
  modalTitle.textContent = title;
  modalText.innerHTML = text;


  // Exibe o modal
  modal.classList.add("show");

  // Impede rolagem da página enquanto o modal estiver aberto
  document.body.classList.add("no-scroll");
}

// ------------------------------------------------------
// FUNÇÃO PARA FECHAR O MODAL
// ------------------------------------------------------

function closeModal() {
  modal.classList.remove("show");
  document.body.classList.remove("no-scroll");
}

// ------------------------------------------------------
// EVENTOS DO MODAL
// ------------------------------------------------------

// Abre o modal geral ao clicar no botão do topo
openGeneralModalBtn.addEventListener("click", function () {
  openModal(
    "As 20 habilidades essenciais para dominar o mercado digital, criar produtos de alto valor e escalar negócios.",
    "O mercado digital mudou. Hoje, saber apenas uma habilidade isolada não é mais suficiente para garantir o seu sucesso ou o da sua empresa."
  );
});

// Fecha pelo botão X
closeModalBtn.addEventListener("click", closeModal);

// Fecha pelo botão do rodapé
closeModalFooterBtn.addEventListener("click", closeModal);

// Fecha clicando fora da caixa do modal
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    closeModal();
  }
});

// ======================================================
// PARTE 6 - MODAL DOS CARDS
// ======================================================
// Agora vamos reaproveitar o modal.
// Cada card tem um botão "Ver detalhes".
// Quando clicar, vamos abrir o modal com o título e texto
// do card correspondente.
// ======================================================

// Seleciona todos os botões dos cards
const cardButtons = document.querySelectorAll(".open-card-modal");

cardButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const card = button.closest(".card");

    const title = card.querySelector("h4").textContent;

    const paragraphs = card.querySelectorAll(".card-body p");

    let content = "";

    paragraphs.forEach((p) => {
      content += `<p>${p.textContent}</p>`;
    });

    openModal(title, content);
  });
});

// ======================================================
// PARTE 7 - BARRA DE BUSCA
// ======================================================
// Agora vamos filtrar os cards conforme o usuário digita.
// Primeiro selecionamos os elementos necessários.
// ======================================================

// Campo de busca
const searchInput = document.getElementById("searchInput");

// Todos os cards
const cards = document.querySelectorAll(".card");

// Mensagem exibida quando nada for encontrado
const emptyState = document.getElementById("emptyState");

// ------------------------------------------------------
// EVENTO DE DIGITAÇÃO NA BUSCA
// ------------------------------------------------------
// Toda vez que o usuário digitar:
// - pegamos o texto digitado
// - comparamos com o título dos cards
// - mostramos apenas os cards que combinarem
// ------------------------------------------------------

searchInput.addEventListener("input", function () {
  // Pega o valor digitado, em letras minúsculas e sem espaços extras
  const term = searchInput.value.toLowerCase().trim();

  // Variável para contar quantos cards ficaram visíveis
  let visibleCards = 0;

  // Percorre todos os cards
  cards.forEach(function (card) {
    // Pega o título do card em minúsculas
    const title = card.querySelector("h4").textContent.toLowerCase();

    // Verifica se o título contém o termo digitado
    if (title.includes(term)) {
      // Mostra o card
      card.classList.remove("hidden-card");
      visibleCards++;
    } else {
      // Esconde o card
      card.classList.add("hidden-card");
    }
  });

  // Se nenhum card ficou visível, mostra a mensagem
  if (visibleCards === 0) {
    emptyState.classList.add("show");
  } else {
    emptyState.classList.remove("show");
  }
});

// ======================================================
// PARTE 8 - CARROSSEL
// ======================================================
// Agora vamos fazer a troca de slides.
// Primeiro selecionamos os elementos visuais do carrossel.
// ======================================================

// Elementos que recebem os dados do slide
const carouselImage = document.getElementById("carouselImage");
const carouselTitle = document.getElementById("carouselTitle");
const carouselText = document.getElementById("carouselText");

// Botões de navegação
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// ------------------------------------------------------
// ARRAY DE SLIDES
// ------------------------------------------------------
// Cada slide é um objeto com:
// - image
// - title
// - text
// ------------------------------------------------------

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
    title: "Python",
    text: "Uma linguagem de programação versátil, simples de aprender e amplamente utilizada em desenvolvimento web, automação, análise de dados, inteligência artificial e ciência de dados. É uma das linguagens mais requisitadas pelo mercado de tecnologia."
  },
  {
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80",
    title: "JavaScript",
    text: "Principal linguagem para desenvolvimento web, utilizada para criar páginas interativas e aplicações modernas. Também pode ser usada no back-end com Node.js, tornando possível desenvolver soluções completas com uma única linguagem."
  },
  {
    image:
      "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?auto=format&fit=crop&w=1400&q=80",
    title: "Lógica de programação Pro",
    text: "A base do desenvolvimento de software. Ela ensina a criar algoritmos, resolver problemas de forma estruturada e desenvolver soluções eficientes em qualquer linguagem de programação."
  }
];

// ------------------------------------------------------
// ÍNDICE DO SLIDE ATUAL
// ------------------------------------------------------
// Guardamos em qual slide estamos.
// Começamos do 0 porque arrays começam no 0.
// ------------------------------------------------------

let currentSlide = 0;

// ------------------------------------------------------
// FUNÇÃO PARA RENDERIZAR O SLIDE
// ------------------------------------------------------
// Essa função pega o slide atual e joga os dados na tela.
// ------------------------------------------------------

function renderSlide() {
  const slide = slides[currentSlide];

  carouselImage.src = slide.image;
  carouselImage.alt = slide.title;
  carouselTitle.textContent = slide.title;
  carouselText.textContent = slide.text;
}

// ------------------------------------------------------
// BOTÃO PRÓXIMO
// ------------------------------------------------------

nextBtn.addEventListener("click", function () {
  currentSlide++;

  // Se passar do último slide, volta para o primeiro
  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }

  renderSlide();
});

// ------------------------------------------------------
// BOTÃO ANTERIOR
// ------------------------------------------------------

prevBtn.addEventListener("click", function () {
  currentSlide--;

  // Se voltar antes do primeiro, vai para o último
  if (currentSlide < 0) {
    currentSlide = slides.length - 1;
  }

  renderSlide();
});

// ======================================================
// PARTE 9 - FECHAR COM A TECLA ESC
// ======================================================
// Aqui criamos uma melhoria de usabilidade.
// Quando o usuário apertar ESC:
// - fecha o modal
// - se o menu mobile estiver aberto, fecha também
// ======================================================

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeModal();

    if (isMobile() && sidebar.classList.contains("open")) {
      closeSidebarMobile();
    }
  }
});

// ======================================================
// PARTE 10 - INICIALIZAÇÃO
// ======================================================
// Algumas partes do sistema precisam ser "desenhadas"
// assim que a página carregar.
// Nesse projeto, o carrossel precisa mostrar o primeiro slide.
// ======================================================

renderSlide();

// ======================================================
// PARTE 11 - PERGUNTAS FREQUENTES (ACORDEÃO)
// ======================================================
// Adiciona a funcionalidade de abrir e fechar as
// perguntas frequentes através do toggle de classes.
// ======================================================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {
  const questionBtn = item.querySelector(".faq-question");

  questionBtn.addEventListener("click", function () {
    // Opcional: Se quiser que as outras perguntas se fechem ao abrir uma,
    // descomente a linha abaixo:
    // faqItems.forEach(i => { if (i !== item) i.classList.remove("active"); });

    // Alterna a classe "active" no item atual para abrir/fechar a resposta
    item.classList.toggle("active");
  });
});
