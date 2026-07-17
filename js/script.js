// ===== Efeito de digitação no terminal do hero =====
const nomeParaDigitar = "GustavoHSS1"; // troque pelo seu nome/usuário
const typedEl = document.getElementById('typedName');

function digitar(texto, el, i = 0) {
  if (!el) return;
  if (i <= texto.length) {
    el.textContent = texto.slice(0, i);
    setTimeout(() => digitar(texto, el, i + 1), 90);
  }
}
digitar(nomeParaDigitar, typedEl);

// ===== Alternar tema claro/escuro =====
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

const temaSalvo = localStorage.getItem('theme');
if (temaSalvo) root.setAttribute('data-theme', temaSalvo);

themeToggle?.addEventListener('click', () => {
  const atual = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  if (atual === 'dark') {
    root.removeAttribute('data-theme');
  } else {
    root.setAttribute('data-theme', 'light');
  }
  localStorage.setItem('theme', atual);
});

// ===== Menu mobile (burger) =====
const burgerBtn = document.getElementById('burgerBtn');
const navLinks = document.querySelector('.nav__links');

burgerBtn?.addEventListener('click', () => {
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position = 'absolute';
  navLinks.style.top = '64px';
  navLinks.style.right = '6vw';
  navLinks.style.background = 'var(--ink-2)';
  navLinks.style.padding = '1rem 1.5rem';
  navLinks.style.borderRadius = '8px';
  navLinks.style.border = '1px solid var(--line)';
});

// ===== Ano dinâmico no rodapé =====
document.getElementById('year').textContent = new Date().getFullYear();