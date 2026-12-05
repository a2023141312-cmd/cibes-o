/* ======================================================
   Cibersão — interações
   ====================================================== */
document.addEventListener('DOMContentLoaded', () => {
  iniciarP3();
  iniciarP4();
  iniciarP7();
  iniciarP8();
  iniciarP10();
  iniciarP12();
});

/* ---------- P3: animação de chegada das mensagens ---------- */
function iniciarP3() {
  const msg = document.getElementById('msg-recebida');
  const texto = document.getElementById('texto-resposta');
  if (!msg) return;

  // Mensagem recebida aparece primeiro
  setTimeout(() => msg.classList.add('visivel'), 400);

  // Depois o texto de resposta surge (substitui se estava vazio)
  if (texto) {
    const original = texto.textContent;
    texto.textContent = '';
    setTimeout(() => {
      texto.textContent = original;
      texto.style.opacity = '0';
      texto.style.transition = 'opacity .6s';
      requestAnimationFrame(() => texto.style.opacity = '1');
    }, 1600);
  }
}

/* ---------- P4: esqueci-me da palavra-passe ---------- */
function iniciarP4() {
  const btn = document.getElementById('btn-esqueci');
  const pass = document.getElementById('pass');
  const entrar = document.getElementById('btn-entrar');
  if (!btn) return;

  btn.addEventListener('click', () => {
    pass.value = '*********';
    entrar.classList.remove('desativado');
    entrar.removeAttribute('aria-disabled');
    entrar.removeAttribute('tabindex');
  });
}

/* ---------- P7: contador do carrinho ---------- */
function iniciarP7() {
  const contador = document.getElementById('contador-carrinho');
  if (!contador) return