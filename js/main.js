/* Clínica Aurora: interações da página */

// Troque aqui pelo número real (DDI + DDD + número, só dígitos).
// Quando o bot do n8n estiver pronto, basta apontar para o número dele.
const WHATSAPP_NUMBER = '5521900000000';

/* ---------- Links do WhatsApp ---------- */
document.querySelectorAll('[data-whatsapp]').forEach((link) => {
  const msg = link.dataset.msg || 'Olá! Gostaria de agendar uma avaliação.';
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
});

/* ---------- Header: borda ao rolar ---------- */
const header = document.querySelector('[data-header]');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Menu mobile ---------- */
const toggle = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('[data-menu]');

const setMenu = (open) => {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('.sr-only').textContent = open ? 'Fechar menu' : 'Abrir menu';
  menu.classList.toggle('is-open', open);
};

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

/* ---------- Comparador antes e depois ---------- */
const CASES = {
  clareamento: {
    label: 'clareamento',
    note: 'Clareamento combinado: 2 sessões no consultório e 14 dias de moldeira em casa.',
    before: 'Antes do clareamento: dentes amarelados',
    after: 'Depois do clareamento: dentes mais claros e uniformes',
  },
  lentes: {
    label: 'lentes',
    note: 'Seis lentes de porcelana nos dentes superiores, planejadas com simulação digital do sorriso.',
    before: 'Antes das lentes: dentes com formatos e tons diferentes',
    after: 'Depois das lentes: dentes alinhados em forma e cor',
  },
  alinhadores: {
    label: 'alinhadores',
    note: 'Dez meses de alinhadores invisíveis para corrigir apinhamento na arcada inferior.',
    before: 'Antes dos alinhadores: dentes apinhados',
    after: 'Depois dos alinhadores: dentes alinhados',
  },
};

const compare = document.querySelector('[data-compare]');
const range = compare.querySelector('[data-range]');
const imgBefore = compare.querySelector('[data-before]');
const imgAfter = compare.querySelector('[data-after]');
const note = document.querySelector('[data-case-note]');

const setPos = (value) => compare.style.setProperty('--pos', `${value}%`);
range.addEventListener('input', () => setPos(range.value));

const tabs = [...document.querySelectorAll('[data-tabs] [role="tab"]')];

const selectCase = (tab) => {
  const key = tab.dataset.case;
  const data = CASES[key];

  tabs.forEach((t) => {
    const active = t === tab;
    t.setAttribute('aria-selected', String(active));
    t.tabIndex = active ? 0 : -1;
  });
  compare.setAttribute('aria-labelledby', tab.id);

  imgBefore.src = `assets/img/casos/${key}-antes.webp`;
  imgAfter.src = `assets/img/casos/${key}-depois.webp`;
  imgBefore.alt = data.before;
  imgAfter.alt = data.after;
  note.textContent = data.note;

  range.value = 50;
  setPos(50);
};

tabs.forEach((tab) => {
  tab.addEventListener('click', () => selectCase(tab));
  tab.addEventListener('keydown', (e) => {
    const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const visible = tabs.filter((t) => !t.hidden);
    const i = visible.indexOf(tab);
    const next = visible[(i + dir + visible.length) % visible.length];
    next.focus();
    selectCase(next);
  });
});

/* ---------- Carrossel do Quem somos ---------- */
const carousel = document.querySelector('[data-carousel]');
if (carousel) {
  const slides = [...carousel.querySelectorAll('.carousel-slide')];
  const dotsBox = carousel.querySelector('[data-dots]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0;
  let timer = null;

  const dots = slides.map((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot';
    dot.setAttribute('aria-label', `Mostrar foto ${i + 1}`);
    dot.addEventListener('click', () => { show(i); restart(); });
    dotsBox.append(dot);
    return dot;
  });

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === current)));
  }

  const start = () => { if (!reduceMotion) timer = setInterval(() => show(current + 1), 6000); };
  const stop = () => { clearInterval(timer); timer = null; };
  const restart = () => { stop(); start(); };

  carousel.querySelector('[data-prev]').addEventListener('click', () => { show(current - 1); restart(); });
  carousel.querySelector('[data-next]').addEventListener('click', () => { show(current + 1); restart(); });
  carousel.addEventListener('mouseenter', stop);
  carousel.addEventListener('mouseleave', start);
  carousel.addEventListener('focusin', stop);
  carousel.addEventListener('focusout', start);

  show(0);
  start();
}

/* ---------- Ano no rodapé ---------- */
document.querySelector('[data-year]').textContent = new Date().getFullYear();
