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

  setTimeout(() => msg.classList.add('visivel'), 400);

  if (texto) {
    const original = texto.textContent;
    texto.textContent = '';
    setTimeout(() => {
      texto.textContent = original;
      texto.style.opacity = '0';
      texto.style.transition = 'opacity .6s';
      requestAnimationFrame(() => { texto.style.opacity = '1'; });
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
  if (!contador) return;

  let total = 0;
  document.querySelectorAll('.btn-adicionar').forEach(btn => {
    btn.addEventListener('click', () => {
      total += 1;
      contador.textContent = total;
      btn.classList.add('adicionado');
      btn.textContent = 'Adicionado ✓';
    });
  });
}

/* ---------- P8: ativa "Encomendar" com a checkbox ---------- */
function iniciarP8() {
  const check = document.getElementById('check-aceito');
  const btn = document.getElementById('btn-encomendar');
  if (!check || !btn) return;

  check.addEventListener('change', () => {
    if (check.checked) {
      btn.classList.remove('desativado');
      btn.removeAttribute('aria-disabled');
      btn.removeAttribute('tabindex');
    } else {
      btn.classList.add('desativado');
      btn.setAttribute('aria-disabled', 'true');
      btn.setAttribute('tabindex', '-1');
    }
  });
}

/* ---------- P10: pop-ups sequenciais ---------- */
function iniciarP10() {
  const popup = document.getElementById('popup');
  const texto = document.getElementById('popup-texto');
  const proximo = document.getElementById('popup-proximo');
  const btnX = document.getElementById('popup-x');
  if (!popup) return;

  const passos = [
    "Muitos browsers atuais identificam automaticamente quando um site é inseguro, emitindo um aviso. No entanto, isto não é 100% garantido — por isso, é sempre melhor ter as seguintes informações em mente.",
    "Aqui está a faltar algo. Um site seguro apresenta sempre um selo que comprova essa fidedignidade. Ao lado do link encontras um ícone de um cadeado, ou até de um escudo, indicando que o site é seguro.",
    "O próprio link pode falar muito no caso de um site com vulnerabilidades. Procura sempre estar em websites que apresentem \"https\" nos seus URLs, em vez de apenas \"http\". Os primeiros apresentam uma camada extra de encriptação. Lembra-te: \"S\" de Segurança.",
    "O link apresenta um formato incomum que não estás habituado a ver? Suspeita! Averigua se o nome do website e o nome apresentado no link correspondem e se há pequenos erros na escrita.",
    "O site tem uma aparência pouco profissional? Ou com óbvias falhas de design? Isso também pode ser um sinal — e não apenas um descuido do designer contratado.",
    "Procura a existência de informações de contacto. Muitas vezes, este tipo de sites omite a sua localização ou números de telefone.",
    "Mantém-te seguro. Se sentes que algo parece errado, suspeita!",
    "Clica no X para voltares ao ecrã inicial."
  ];

  let atual = 0;
  popup.hidden = false;
  texto.textContent = passos[atual];

  proximo.addEventListener('click', () => {
    atual++;
    if (atual < passos.length) {
      texto.textContent = passos[atual];
      if (atual === passos.length - 1) {
        proximo.hidden = true;
        btnX.hidden = false;
      }
    }
  });
}

/* ---------- P12: escolha de palavra-passe ---------- */
function iniciarP12() {
  const form = document.getElementById('form-escolha');
  if (!form) return;
  const aviso = document.getElementById('aviso-escolha');
  const corretas = new Set(['B', 'D', 'I', 'K']);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const marcadas = [...form.querySelectorAll('input[type="checkbox"]:checked')]
      .map(cb => cb.value);

    if (marcadas.length === 0) {
      aviso.textContent = 'Seleciona pelo menos uma opção.';
      return;
    }

    const temErradas = marcadas.some(v => !corretas.has(v));
    if (temErradas) {
      window.location.href = 'incorreto.html';
    } else {
      window.location.href = 'correto.html';
    }
  });
}