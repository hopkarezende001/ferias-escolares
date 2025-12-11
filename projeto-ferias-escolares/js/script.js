
document.addEventListener("DOMContentLoaded", function () {
  const botao = document.querySelector(".hamburger");
  const menu = document.querySelector("nav");

  if (botao) {
    botao.addEventListener("click", () => {
      menu.classList.toggle("show");
    });
  }
});

//  validaçãp do formulario 
function validarFormulario() {
  const nome = document.querySelector("input[name='nome']").value.trim();
  const email = document.querySelector("input[name='email']").value.trim();
  const assunto = document.querySelector("input[name='assunto']").value.trim();
  const mensagem = document.querySelector("textarea[name='mensagem']").value.trim();

  if (nome.length < 3) {
    alert("O nome deve ter pelo menos 3 caracteres.");
    return false;
  }

  if (!email.includes("@") || email.length < 6) {
    alert("Digite um e-mail válido.");
    return false;
  }

  if (assunto.length < 2) {
    alert("O assunto é obrigatório.");
    return false;
  }

  if (mensagem.length < 10) {
    alert("A mensagem deve ter pelo menos 10 caracteres.");
    return false;
  }

  return true; // permite enviar para processa.html
}

// CARDS
const cards = document.querySelectorAll(".card, .card-destino");

cards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.03)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
  });
});