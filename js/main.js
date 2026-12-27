/* =========================================================
   OFICINA DO AÇAÍ — "Açaí em movimento"
   ========================================================= */

// ===== Configurações da loja (edite aqui) =====
const CONFIG = {
  whatsapp: '5571999255741', // DDI + DDD + número, só dígitos
  ifood: 'https://www.ifood.com.br/delivery/salvador-ba/oficina-do-acai-itapua/137c2135-e156-402c-a7fb-fdd24e3cf42a',
};

// ===== Cardápio (igual ao iFood) =====
// "Monte seu açaí": cada tamanho dá direito a N complementos grátis (caldas + acompanhamentos)
const TAMANHOS = [
  { nome: '300ml', preco: 30.9, gratis: 4 },
  { nome: '400ml', preco: 32.9, gratis: 5 },
  { nome: '500ml', preco: 37.9, gratis: 6 },
  { nome: '700ml', preco: 49.9, gratis: 7 },
  { nome: '1 Litro', preco: 67.9, gratis: 7 },
];

const CALDAS = ['Calda de morango', 'Leite condensado', 'Doce de leite'];

const ACOMPANHAMENTOS = [
  'Chocoball', 'Leite em pó', 'Jujuba', 'Coco ralado', 'Granulado',
  'Paçoca', 'Ovomaltine', 'Amendoim granulado', 'Farinha láctea', 'Banana',
];

const EXTRAS = [
  { nome: 'Creme de avelã', preco: 4.0 },
  { nome: 'Jujuba', preco: 2.0 },
  { nome: 'Paçoca', preco: 2.0 },
  { nome: 'Ovomaltine', preco: 2.5 },
  { nome: 'Granola', preco: 2.0 },
];

// "Combos prontos" (scroll horizontal).
// "c" = cor do brilho; "ing" = [ingrediente, largura, x%, y%] flutuando ao redor da tigela.
const COMBOS = [
  {
    nome: 'Combo Leite em Pó', c: '#e9cf72',
    descricao: 'Açaí tradicional com leite condensado, banana e leite em pó: uma combinação perfeita de cremosidade.',
    tags: ['Leite condensado', 'Banana', 'Leite em pó'],
    tamanhos: [['300ml', 30.9], ['400ml', 33.9], ['500ml', 38.9], ['700ml', 50.9], ['1 Litro', 68.9]],
    foto: 'img/fotos/tigela-banana.webp',
    ing: [['banana-1', 120, 4, 6], ['banana-2', 110, 74, 2], ['amora', 70, 82, 72], ['mirtilo', 50, 6, 76]],
  },
  {
    nome: 'Combo Granola', c: '#c88a3c',
    descricao: 'Açaí tradicional com granola, banana e leite condensado: uma explosão de sabores.',
    tags: ['Granola', 'Banana', 'Leite condensado'],
    tamanhos: [['300ml', 30.9], ['400ml', 33.9], ['500ml', 38.9]],
    foto: 'img/fotos/tigela-granola.webp',
    ing: [['framboesa', 100, 4, 8], ['mirtilo', 60, 78, 6], ['banana-2', 100, 80, 70], ['amora-2', 60, 8, 76]],
  },
  {
    nome: 'Monte o seu', c: '#7ce800', monte: true,
    descricao: 'Escolha o tamanho e ganhe de 4 a 7 complementos grátis. Caldas, acompanhamentos e extras em potinhos separados.',
    tags: ['4 a 7 grátis', 'Caldas', 'Extras'],
    tamanhos: TAMANHOS.map((t) => [t.nome, t.preco]),
    foto: 'img/fotos/copo-acai.webp',
    ing: [['framboesa', 110, 2, 6], ['amora', 90, 78, 4], ['mirtilo', 56, 84, 72], ['banana-1', 90, 4, 72]],
  },
];

const VIEWBOX = {
  strawberry: '0 0 100 112', banana: '0 0 100 100', berry: '0 0 40 40',
  leaf: '0 0 120 60', choco: '0 0 80 80', coconut: '0 0 100 70',
};

// ===== Utilidades =====
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const moeda = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const linkWhats = (texto) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const desktop = () => window.matchMedia('(min-width: 901px)').matches;
const temGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

// ===== Folha de palmeira (gerada) =====
function construirFolha() {
  const NS = 'http://www.w3.org/2000/svg';
  const sym = $('#frond');
  const P0 = [20, 380], P1 = [120, 120], P2 = [380, 20];
  const ponto = (t) => [0, 1].map((i) => (1 - t) ** 2 * P0[i] + 2 * (1 - t) * t * P1[i] + t ** 2 * P2[i]);
  const tangente = (t) => {
    const d = [0, 1].map((i) => 2 * (1 - t) * (P1[i] - P0[i]) + 2 * t * (P2[i] - P1[i]));
    return Math.atan2(d[1], d[0]) * 180 / Math.PI;
  };
  let d = '';
  for (let t = 0.08; t < 0.97; t += 0.045) {
    const [x, y] = ponto(t);
    const ang = tangente(t);
    const L = 150 * (1 - t * 0.75);
    const w = 9 * (1 - t * 0.5);
    for (const lado of [-1, 1]) {
      const a = ((ang + lado * 58) * Math.PI) / 180;
      const ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L;
      const px = -Math.sin(a) * w, py = Math.cos(a) * w;
      const mx = (x + ex) / 2, my = (y + ey) / 2;
      d += `M${x.toFixed(1)} ${y.toFixed(1)}Q${(mx + px).toFixed(1)} ${(my + py).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}Q${(mx - px).toFixed(1)} ${(my - py).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}Z`;
    }
  }
  const caule = document.createElementNS(NS, 'path');
  caule.setAttribute('d', `M${P0}Q${P1} ${P2}`);
  caule.setAttribute('stroke', 'currentColor');
  caule.setAttribute('stroke-width', '5');
  caule.setAttribute('fill', 'none');
  const folhas = document.createElementNS(NS, 'path');
  folhas.setAttribute('d', d);
  sym.append(caule, folhas);
}

// ===== Partículas (bokeh + faíscas) =====
function iniciarParticulas() {
  const canvas = $('.hero__particles');
  const ctx = canvas.getContext('2d');
  const hero = $('.hero');
  let w, h, dpr, ativo = true;
  const N = window.innerWidth < 700 ? 34 : 70;
  const cores = ['214,70,255', '255,90,200', '124,232,0', '255,255,255'];

  const criar = () => {
    const bokeh = Math.random() < 0.35;
    return {
      x: Math.random() * w, y: Math.random() * h,
      r: bokeh ? 20 + Math.random() * 60 : 1 + Math.random() * 2.6,
      a: bokeh ? 0.05 + Math.random() * 0.1 : 0.3 + Math.random() * 0.6,
      vx: (Math.random() - 0.5) * 0.2,
      vy: bokeh ? -0.1 - Math.random() * 0.15 : -0.25 - Math.random() * 0.6,
      cor: bokeh ? cores[Math.random() < 0.7 ? 0 : 1] : cores[Math.random() < 0.5 ? 2 : 3],
      fase: Math.random() * Math.PI * 2,
    };
  };

  const redimensionar = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.offsetWidth; h = hero.offsetHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  redimensionar();
  const ps = Array.from({ length: N }, criar);
  window.addEventListener('resize', redimensionar);

  new IntersectionObserver(([e]) => { ativo = e.isIntersecting; if (ativo) requestAnimationFrame(loop); }).observe(hero);

  function loop(t) {
    if (!ativo) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of ps) {
      p.x += p.vx + Math.sin(t / 2000 + p.fase) * 0.15;
      p.y += p.vy;
      if (p.y < -p.r * 2) { Object.assign(p, criar(), { y: h + p.r }); }
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      const tw = p.r < 4 ? 0.6 + 0.4 * Math.sin(t / 300 + p.fase) : 1;
      g.addColorStop(0, `rgba(${p.cor},${p.a * tw})`);
      g.addColorStop(1, `rgba(${p.cor},0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduzMovimento) requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

// ===== Combos =====
function renderCombos() {
  $('#sabores-track').innerHTML = COMBOS.map((s, i) => `
    <article class="sabor" style="--c:${s.c}" data-combo="${i}">
      <div class="sabor__text">
        <div class="sabor__num">0${i + 1}</div>
        <h3>${s.nome}</h3>
        <p>${s.descricao}</p>
        <ul class="sabor__tags">${s.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
        <div class="sabor__sizes" role="radiogroup" aria-label="Tamanho">
          ${s.tamanhos.map(([n], k) => `
            <label class="chip chip--sm">
              <input type="radio" name="combo-${i}" value="${k}" ${k === 0 ? 'checked' : ''}>
              <span>${n}</span>
            </label>`).join('')}
        </div>
        <div class="sabor__buy">
          <span class="sabor__price">${moeda(s.tamanhos[0][1])}</span>
          ${s.monte
            ? '<a class="btn btn--lime" href="#monte"><span>Montar agora</span></a>'
            : '<a class="btn btn--lime sabor__cta" target="_blank" rel="noopener" href="#"><span>Quero esse</span></a>'}
          <a class="btn btn--ghost btn--ifood" target="_blank" rel="noopener" href="${CONFIG.ifood}"><span>iFood</span></a>
        </div>
      </div>
      <div class="sabor__visual" aria-hidden="true">
        <div class="sabor__orb"></div>
        <img class="sabor__bowl" src="${s.foto}" alt="${s.nome}" loading="lazy">
        ${s.ing.map(([nome, tam, x, y], k) => `
          <img class="sabor__ing" src="img/frutas/${nome}.webp" alt="" loading="lazy"
               style="width:${tam}px;left:${x}%;top:${y}%;animation-delay:${-k * 1.7}s">`).join('')}
      </div>
    </article>
  `).join('');

  $$('.sabor').forEach((el) => {
    const combo = COMBOS[el.dataset.combo];
    const atualizar = () => {
      const idx = $('input:checked', el).value;
      const [tam, preco] = combo.tamanhos[idx];
      $('.sabor__price', el).textContent = moeda(preco);
      if (combo.monte) {
        // leva o tamanho escolhido para o "Monte o seu"
        const alvo = $(`#sizes input[value="${idx}"]`);
        if (alvo) { alvo.checked = true; atualizarTotal(); }
        return;
      }
      $('.sabor__cta', el).href = linkWhats(`Olá, Oficina do Açaí! Quero o ${combo.nome} (${combo.tags.join(' + ')}) de ${tam}: ${moeda(preco)}.`);
    };
    el.addEventListener('change', atualizar);
    atualizar();
  });
}

// ===== Monte o seu =====
const chip = (name, value, label, extra = '', type = 'checkbox') => `
  <label class="chip">
    <input type="${type}" name="${name}" value="${value}" ${extra}>
    <span>${label}</span>
  </label>`;

function renderBuilder() {
  $('#sizes').innerHTML = TAMANHOS.map((t, i) =>
    chip('tamanho', i, `${t.nome}<small>${moeda(t.preco)} · ${t.gratis} grátis</small>`, i === 0 ? 'checked' : '', 'radio')).join('');
  $('#caldas').innerHTML = CALDAS.map((c) => chip('gratis', c, c)).join('');
  $('#acompanhamentos').innerHTML = ACOMPANHAMENTOS.map((c) => chip('gratis', c, c)).join('');
  $('#extras').innerHTML = EXTRAS.map((e, i) => chip('extra', i, `${e.nome}<small>+ ${moeda(e.preco)}</small>`)).join('');
}

function lerPedido() {
  const form = $('#builder');
  const tamanho = TAMANHOS[$('input[name="tamanho"]:checked', form).value];
  const gratis = $$('input[name="gratis"]:checked', form).map((i) => i.value);
  const extras = $$('input[name="extra"]:checked', form).map((i) => EXTRAS[i.value]);
  const total = tamanho.preco + extras.reduce((s, e) => s + e.preco, 0);
  return { tamanho, gratis, extras, total };
}

function atualizarTotal() {
  const { tamanho } = lerPedido();
  // respeita o limite de complementos grátis do tamanho escolhido
  const marcados = $$('input[name="gratis"]:checked');
  marcados.slice(tamanho.gratis).forEach((i) => { i.checked = false; });
  const n = Math.min(marcados.length, tamanho.gratis);
  const cheio = n >= tamanho.gratis;
  $$('input[name="gratis"]').forEach((i) => { i.disabled = cheio && !i.checked; });

  const contador = $('#free-count');
  contador.textContent = `${n}/${tamanho.gratis} grátis`;
  contador.classList.toggle('is-full', cheio);

  const { extras, total } = lerPedido();
  const el = $('#total');
  el.textContent = moeda(total);
  $('#count').textContent = `${n} grátis${extras.length ? ` · ${extras.length} extra${extras.length > 1 ? 's' : ''}` : ''}`;
  if (temGSAP) gsap.fromTo(el, { scale: 1.12 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
}

function enviarPedido(e) {
  e.preventDefault();
  const { tamanho, gratis, extras, total } = lerPedido();
  const caldas = gratis.filter((g) => CALDAS.includes(g));
  const acomp = gratis.filter((g) => !CALDAS.includes(g));
  const texto = [
    'Olá, Oficina do Açaí! Quero montar meu açaí:',
    `• Tamanho: ${tamanho.nome}`,
    `• Caldas: ${caldas.length ? caldas.join(', ') : 'nenhuma'}`,
    `• Acompanhamentos: ${acomp.length ? acomp.join(', ') : 'nenhum'}`,
    extras.length ? `• Extras: ${extras.map((x) => `${x.nome} (+${moeda(x.preco)})`).join(', ')}` : null,
    `• Total: ${moeda(total)}`,
  ].filter(Boolean).join('\n');
  window.open(linkWhats(texto), '_blank', 'noopener');
}

// ===== Manifesto: separa palavras =====
function separarPalavras() {
  const el = $('[data-split]');
  const destaque = /^(cremoso|gelado|crocante,?|pouco\.?)$/i;
  el.innerHTML = el.textContent.trim().split(/\s+/)
    .map((p) => `<span class="w${destaque.test(p) ? ' hl' : ''}">${p}</span>`).join(' ');
}

// ===== Menu, header e cursor =====
function iniciarInterface(lenis) {
  const btn = $('.menu-toggle');
  const nav = $('.nav');
  btn.addEventListener('click', () => {
    const aberto = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', aberto);
  });

  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const alvo = $(a.getAttribute('href'));
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    if (!alvo) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(alvo, { duration: 1.6 });
    else alvo.scrollIntoView({ behavior: reduzMovimento ? 'auto' : 'smooth' });
  }));

  const header = $('.header');
  const aoRolar = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  // cursor personalizado
  const cursor = $('.cursor');
  if (!temGSAP || !window.matchMedia('(hover: hover)').matches) return;
  const cx = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' });
  const cy = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' });
  window.addEventListener('mousemove', (e) => { cursor.classList.add('is-active'); cx(e.clientX); cy(e.clientY); });
  document.addEventListener('mouseover', (e) => cursor.classList.toggle('is-hover', !!e.target.closest('a, button, label')));
}

// ===== Animações (GSAP) =====
function iniciarAnimacoes() {
  gsap.registerPlugin(ScrollTrigger);

  // --- Abertura cinematográfica ---
  const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
  intro
    .to('.loader', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' })
    .add(() => { document.body.classList.remove('is-loading'); window.__lenis?.start(); }, '<0.4')
    .from('.hero__bigword', { yPercent: 40, opacity: 0, duration: 2 }, '<0.3')
    .from('.hero__cup-wrap', { y: 260, scale: 0.7, rotation: 8, opacity: 0, duration: 1.8 }, '<0.1')
    .from('.headline .word', { yPercent: 120, rotation: 6, duration: 1.3, stagger: 0.07 }, '<0.2')
    .from('.ing__m', { scale: 0, opacity: 0, rotation: -60, duration: 1.4, stagger: 0.06, ease: 'back.out(1.6)' }, '<0.4')
    .from(['.hero .eyebrow', '.hero__sub', '.hero__ctas', '.scroll-hint'], { y: 30, opacity: 0, duration: 1, stagger: 0.1 }, '<0.2')
    .from('.header', { y: -40, opacity: 0, duration: 1 }, '<');

  // --- Parallax de mouse no hero ---
  if (window.matchMedia('(hover: hover)').matches) {
    const camadas = $$('.ing').map((ing) => {
      const m = $('.ing__m', ing);
      const d = parseFloat(ing.dataset.depth);
      return { d, x: gsap.quickTo(m, 'x', { duration: 1.2, ease: 'power3' }), y: gsap.quickTo(m, 'y', { duration: 1.2, ease: 'power3' }) };
    });
    const copoX = gsap.quickTo('.hero__cup-wrap', 'x', { duration: 1.4, ease: 'power3' });
    const copoR = gsap.quickTo('.hero__cup-wrap', 'rotation', { duration: 1.4, ease: 'power3' });
    $('.hero').addEventListener('mousemove', (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      camadas.forEach((c) => { c.x(nx * c.d * 60); c.y(ny * c.d * 60); });
      copoX(nx * -18); copoR(nx * 3);
    });
  }

  const mm = gsap.matchMedia();

  // --- Desktop: hero preso + ingredientes explodindo + sabores horizontais ---
  mm.add('(min-width: 901px)', () => {
    const heroTl = gsap.timeline({
      scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=120%', scrub: 1, pin: true },
    });
    heroTl
      .to('.cup', { scale: 1.45, y: 120, rotation: -8, ease: 'none' }, 0)
      .to('.hero__copy', { y: -160, opacity: 0, ease: 'none' }, 0)
      .to('.hero__bigword', { xPercent: -25, ease: 'none' }, 0)
      .to('.hero__glow', { scale: 1.5, opacity: 0.6, ease: 'none' }, 0)
      .to('.hero__fronds .frond', { rotation: '+=25', scale: 1.15, ease: 'none' }, 0)
      .to('.scroll-hint', { opacity: 0, ease: 'none' }, 0);
    $$('.ing').forEach((ing) => {
      const [x, y, r] = ing.dataset.fly.split(',').map(Number);
      heroTl.to(ing, { x, y, rotation: r, scale: 1.5, ease: 'none' }, 0);
    });

    const track = $('#sabores-track');
    const distancia = () => track.scrollWidth - window.innerWidth;
    const horizontal = gsap.to(track, {
      x: () => -distancia(), ease: 'none',
      scrollTrigger: { trigger: '.sabores', start: 'top top', end: () => `+=${distancia()}`, scrub: 1, pin: true, invalidateOnRefresh: true },
    });
    $$('.sabor').forEach((s) => {
      const opts = { trigger: s, containerAnimation: horizontal, start: 'left right', end: 'right left', scrub: true };
      gsap.fromTo($('.sabor__bowl', s), { rotation: -14, xPercent: 20 }, { rotation: 10, xPercent: -20, ease: 'none', scrollTrigger: opts });
      gsap.fromTo($('.sabor__num', s), { xPercent: 60 }, { xPercent: -60, ease: 'none', scrollTrigger: opts });
      gsap.fromTo($$('.sabor__ing', s), { y: 120 }, { y: -120, ease: 'none', stagger: 0.05, scrollTrigger: opts });
    });
  });

  // --- Mobile: versões leves ---
  mm.add('(max-width: 900px)', () => {
    gsap.to('.cup', { y: 80, scale: 1.1, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    $$('.sabor').forEach((s) => {
      gsap.from($('.sabor__bowl', s), { y: 80, rotation: -10, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: s, start: 'top 75%' } });
    });
  });

  // --- Manifesto: palavras acendem com o scroll ---
  gsap.to('.manifesto .w', {
    opacity: 1, stagger: 0.1, ease: 'none',
    scrollTrigger: { trigger: '.manifesto', start: 'top 65%', end: 'bottom 75%', scrub: true },
  });

  // --- Monte o seu ---
  gsap.from('.builder', { y: 80, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.monte', start: 'top 70%' } });
  gsap.from('.builder .chip', { y: 20, opacity: 0, duration: 0.6, stagger: 0.025, ease: 'power3.out', scrollTrigger: { trigger: '.builder', start: 'top 75%' } });

  // --- A Oficina ---
  gsap.from('.oficina__big', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.oficina', start: 'top 75%' } });
  gsap.from('.oficina__big span', { xPercent: 30, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.oficina', start: 'top 75%' } });
  gsap.from('.info', { y: 60, opacity: 0, duration: 1, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.oficina__grid', start: 'top 85%' } });
}

// ===== Inicialização =====
document.addEventListener('DOMContentLoaded', () => {
  construirFolha();
  renderBuilder();
  renderCombos();
  separarPalavras();
  atualizarTotal();

  const form = $('#builder');
  form.addEventListener('change', atualizarTotal);
  form.addEventListener('submit', enviarPedido);
  $('#whatsapp-link').href = linkWhats('Olá, Oficina do Açaí! Vim pelo site 💜');
  $$('[data-ifood]').forEach((a) => { a.href = CONFIG.ifood; });
  $('#year').textContent = new Date().getFullYear();

  iniciarParticulas();

  // Sem GSAP ou com movimento reduzido: mostra tudo sem animação
  if (!temGSAP || reduzMovimento) {
    document.body.classList.remove('is-loading');
    $('.loader').remove();
    $$('.manifesto .w').forEach((w) => { w.style.opacity = 1; });
    iniciarInterface(null);
    return;
  }

  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.085 });
    lenis.stop(); // trava durante a abertura
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  iniciarInterface(lenis);

  // espera fontes + imagens para a abertura ficar perfeita
  const pronto = Promise.all([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise((r) => (document.readyState === 'complete' ? r() : window.addEventListener('load', r))),
  ]);
  Promise.race([pronto, new Promise((r) => setTimeout(r, 3500))]).then(() => {
    iniciarAnimacoes();
    ScrollTrigger.refresh();
  });
});
