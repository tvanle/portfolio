import 'lenis/dist/lenis.css';
import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { createScene } from './scene.js';
import { createSfx } from './sfx.js';
import { createBurst } from './burst.js';
import { profile, contacts, marquee, stats, partners, morePlayables, process, skills, achievements } from './data.js';

gsap.registerPlugin(ScrollTrigger, SplitText);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const BASE = import.meta.env.BASE_URL;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;
const sfx = createSfx();
const pad2 = (n) => String(n).padStart(2, '0');

/* ------------------------------------------------------------
 * 1. Render content
 * ---------------------------------------------------------- */
const allGames = []; // flat list for the player: { ...game, partner }

function gameCard(g, partnerName, big) {
  const idx = allGames.push({ ...g, partner: partnerName }) - 1;
  const playable = Boolean(g.play);
  const tag = playable ? 'button' : 'div';
  return `<${tag} class="pcard ${big ? 'pcard--big' : ''} ${playable ? '' : 'pcard--soon'}" ${playable ? `data-play="${idx}" data-cursor="Play"` : ''}>
    <div class="pcard__phone">
      <div class="pcard__screen">
        ${g.thumb ? `<img src="${BASE}${g.thumb}" alt="${g.title} gameplay" loading="lazy" onerror="this.remove()">` : ''}
        <span class="pcard__fallback">${g.title}</span>
      </div>
      <span class="pcard__badge mono">${playable ? '▶ Play' : 'Build on request'}</span>
    </div>
    <div class="pcard__meta">
      <span class="mono pcard__genre">${g.genre}</span>
      <h4 class="pcard__title">${g.title}</h4>
      <p class="pcard__desc">${g.desc}</p>
    </div>
  </${tag}>`;
}

function render() {
  $$('[data-name]').forEach((el) => (el.textContent = profile.name[+el.dataset.name]));
  $('[data-role]').textContent = profile.role;
  $('[data-tagline]').textContent = profile.tagline;
  $('[data-short]').textContent = profile.short;
  $('[data-location]').textContent = profile.location;
  $('[data-year]').textContent = new Date().getFullYear();
  const email = contacts.find((c) => c.copy);
  $('[data-email-link]').href = email.href;

  const mq = marquee.map((m) => `<span>${m}</span><i>✦</i>`).join('');
  $$('[data-marquee]').forEach((el) => (el.innerHTML = mq));

  $('[data-stats]').innerHTML = stats
    .map((s) => `<div class="stat"><div class="stat__value"><span data-count="${s.value}">0</span><small>${s.suffix}</small></div><div class="stat__label mono">${s.label}</div></div>`)
    .join('');

  $('[data-partner-wall]').innerHTML = partners
    .map((p, i) => `<a href="#partner-${i}" class="wall__item" style="--pc:${p.color}" data-cursor="${p.games.length} game${p.games.length > 1 ? 's' : ''}"><span class="wall__name">${p.name}</span><span class="mono wall__count">${pad2(p.games.length)}</span></a>`)
    .join('');

  $('[data-partners]').innerHTML = partners
    .map(
      (p, i) => `<article class="partner" id="partner-${i}" style="--pc:${p.color}">
        <header class="partner__head">
          <span class="mono partner__index">${pad2(i + 1)} / ${pad2(partners.length)}</span>
          <h3 class="partner__name" data-text="${p.name}">${p.name}</h3>
          <div class="partner__side"><p class="partner__blurb">${p.blurb}</p><span class="mono partner__count">${pad2(p.games.length)} playable${p.games.length > 1 ? 's' : ''}</span></div>
        </header>
        <div class="partner__games">${p.games.map((g) => gameCard(g, p.name, true)).join('')}</div>
      </article>`
    )
    .join('');

  if (!morePlayables.length) $('.more')?.remove();
  else $('[data-more]').innerHTML = morePlayables.map((g) => gameCard(g, 'Studio project', false)).join('');
  if (morePlayables.length) $('[data-more-count]').textContent = `${pad2(morePlayables.length)} titles`;

  $('[data-process]').innerHTML = process
    .map((p, i) => `<div class="step"><div class="step__dot"><span>${i + 1}</span></div><div class="step__content"><span class="mono step__label">Stage ${pad2(i + 1)}</span><h3 class="step__title">${p.title}</h3><p class="step__text">${p.text}</p></div></div>`)
    .join('');

  $('[data-skills]').innerHTML = skills
    .map(
      (s) => `<div class="skill" data-cursor="Lv.${Math.round(s.level / 10)}">
        <div class="skill__top"><span class="mono skill__group">${s.group}</span><span class="mono skill__lv">LV <b data-count="${Math.round(s.level / 10)}">0</b></span></div>
        <h3 class="skill__name">${s.name}</h3>
        <div class="skill__bar"><span style="--w:${s.level}%"></span></div>
        <div class="mono skill__xp"><span data-count="${s.level * 10}">0</span> / 1000 XP</div>
      </div>`
    )
    .join('');

  $('[data-contacts]').innerHTML = contacts
    .map(
      (c) => `<div class="contact__row">
        <dt class="mono">${c.label}</dt>
        <dd>${c.href ? `<a href="${c.href}" ${c.href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} class="contact__value">${c.value}</a>` : `<span class="contact__value">${c.value}</span>`}
        ${c.copy ? `<button class="contact__copy mono" data-copy="${c.value}" data-cursor="Copy">Copy</button>` : ''}</dd>
      </div>`
    )
    .join('');
}

/* ------------------------------------------------------------
 * 2. Achievements / XP
 * ---------------------------------------------------------- */
const ACH_KEY = 'tl-achievements';
const unlocked = new Set(JSON.parse(localStorage.getItem(ACH_KEY) || '[]'));
const totalXp = Object.values(achievements).reduce((a, b) => a + b.xp, 0);
let xp = [...unlocked].reduce((a, k) => a + (achievements[k]?.xp || 0), 0);

function setXp(animate) {
  const el = $('[data-xp]');
  const bar = $('[data-xpbar]');
  if (animate) {
    const o = { v: +el.textContent || 0 };
    gsap.to(o, { v: xp, duration: 1.2, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(o.v)) });
  } else el.textContent = xp;
  gsap.to(bar, { scaleX: Math.min(1, xp / totalXp), duration: 1.2, ease: 'expo.out' });
}

function unlock(key) {
  const a = achievements[key];
  if (!a || unlocked.has(key)) return;
  unlocked.add(key);
  localStorage.setItem(ACH_KEY, JSON.stringify([...unlocked]));
  xp += a.xp;
  setXp(true);
  sfx.achievement();
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<span class="toast__icon">🏆</span><div><span class="mono toast__label">Achievement unlocked · +${a.xp} XP</span><b class="toast__title">${a.title}</b><span class="toast__text">${a.text}</span></div>`;
  $('.toasts').appendChild(t);
  gsap.fromTo(t, { x: 120, opacity: 0, scale: 0.9 }, { x: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.6)' });
  gsap.to(t, { x: 120, opacity: 0, duration: 0.5, delay: 3.6, ease: 'power3.in', onComplete: () => t.remove() });
  gsap.fromTo('.hud__xp', { scale: 1.25 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
}

/* ------------------------------------------------------------
 * 3. Smooth scroll
 * ---------------------------------------------------------- */
let lenis = null;
function initScroll() {
  if (!reducedMotion) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = $(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    lenis ? lenis.scrollTo(target, { duration: 1.6, offset: -40 }) : target.scrollIntoView({ behavior: 'smooth' });
  });
}

/* ------------------------------------------------------------
 * 4. Cursor, magnetic, scramble, sounds, hero letters
 * ---------------------------------------------------------- */
function initCursor() {
  if (!finePointer) return document.body.classList.add('no-cursor');
  const ring = $('.cursor__ring');
  const dot = $('.cursor__dot');
  const label = $('.cursor__label');
  // follow the pointer 1:1 (no easing lag)
  const rx = gsap.quickSetter(ring, 'x', 'px');
  const ry = gsap.quickSetter(ring, 'y', 'px');
  const dx = gsap.quickSetter(dot, 'x', 'px');
  const dy = gsap.quickSetter(dot, 'y', 'px');
  const cx = $('[data-cx]');
  const cy = $('[data-cy]');
  window.addEventListener('pointermove', (e) => {
    rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY);
    cx.textContent = ((e.clientX / innerWidth) * 2 - 1).toFixed(2);
    cy.textContent = (-(e.clientY / innerHeight) * 2 + 1).toFixed(2);
  });
  window.addEventListener('pointerdown', () => document.body.classList.add('cursor-down'));
  window.addEventListener('pointerup', () => document.body.classList.remove('cursor-down'));
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('[data-cursor], a, button');
    if (!t) return;
    const text = t.dataset.cursor || '';
    label.textContent = text;
    document.body.classList.add(text ? 'cursor-label' : 'cursor-hover');
    sfx.hover();
  });
  document.addEventListener('pointerout', (e) => {
    const t = e.target.closest('[data-cursor], a, button');
    if (!t || t.contains(e.relatedTarget)) return;
    document.body.classList.remove('cursor-label', 'cursor-hover');
  });
}

function initMagnetic() {
  if (!finePointer) return;
  $$('.magnetic').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const strength = el.classList.contains('contact__cta') ? 0.45 : 0.3;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * strength);
      yTo((e.clientY - r.top - r.height / 2) * strength);
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}

function initScramble() {
  const chars = '!<>-_\\/[]{}—=+*^?#▲▶◆';
  $$('.scramble').forEach((el) => {
    const original = el.textContent;
    let raf;
    el.addEventListener('pointerenter', () => {
      let frame = 0;
      cancelAnimationFrame(raf);
      const tick = () => {
        el.textContent = original.split('').map((c, i) => (c === ' ' ? ' ' : i < frame / 2 ? original[i] : chars[(Math.random() * chars.length) | 0])).join('');
        if (frame / 2 < original.length) { frame++; raf = requestAnimationFrame(tick); } else el.textContent = original;
      };
      tick();
    });
  });
}

// Hero letters lift & grow towards the cursor (uses the CSS `translate`/`scale`
// properties so it never fights GSAP's transform on the same element)
function initHeroLetters(chars) {
  if (!finePointer || reducedMotion) return;
  const hero = $('.hero');
  let rects = [];
  const measure = () => (rects = chars.map((c) => { const r = c.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }));
  hero.addEventListener('pointerenter', measure);
  window.addEventListener('resize', measure);
  hero.addEventListener('pointermove', (e) => {
    if (!rects.length) measure();
    chars.forEach((c, i) => {
      const d = Math.hypot(e.clientX - rects[i].x, e.clientY - rects[i].y);
      const f = Math.max(0, 1 - d / 320);
      c.style.setProperty('--lift', `${(-f * 0.12).toFixed(3)}em`);
      c.style.setProperty('--grow', (1 + f * 0.12).toFixed(3));
      c.style.setProperty('--glow', f.toFixed(2));
    });
  });
  hero.addEventListener('pointerleave', () => chars.forEach((c) => { c.style.setProperty('--lift', '0em'); c.style.setProperty('--grow', 1); c.style.setProperty('--glow', 0); }));
}

function initSfxToggle() {
  const btn = $('[data-sfx]');
  const sync = () => { btn.querySelector('b').textContent = sfx.enabled ? 'ON' : 'OFF'; btn.setAttribute('aria-pressed', sfx.enabled); };
  sync();
  btn.addEventListener('click', () => { sfx.toggle(); sync(); sfx.click(); });
}

function initCopy() {
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch { /* clipboard blocked */ }
    b.textContent = 'Copied ✓';
    b.classList.add('is-done');
    setTimeout(() => { b.textContent = 'Copy'; b.classList.remove('is-done'); }, 1800);
    unlock('copy');
  });
}

/* ------------------------------------------------------------
 * 5. Playable player (phone modal with the real ad build)
 * ---------------------------------------------------------- */
function initPlayer() {
  const root = $('.player');
  const frame = $('[data-frame]');
  const loading = $('.phone__loading');
  let current = null;

  const open = (g) => {
    current = g;
    $('[data-p-partner]').textContent = g.partner;
    $('[data-p-title]').textContent = g.title;
    $('[data-p-desc]').textContent = g.desc;
    $('[data-newtab]').href = BASE + g.play;
    loading.style.opacity = 1;
    frame.src = BASE + g.play;
    root.classList.add('is-open');
    root.setAttribute('aria-hidden', 'false');
    lenis?.stop();
    scene.state.paused = true;
    sfx.open();
    gsap.fromTo('.player__backdrop', { opacity: 0 }, { opacity: 1, duration: 0.5 });
    gsap.fromTo('.phone', { y: 160, rotateY: -35, rotateX: 18, scale: 0.7, opacity: 0 }, { y: 0, rotateY: 0, rotateX: 0, scale: 1, opacity: 1, duration: 1.1, ease: 'expo.out' });
    gsap.fromTo('.player__info > *', { x: -40, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.06, duration: 0.8, ease: 'power3.out', delay: 0.15 });
    unlock('play');
  };
  const close = () => {
    if (!root.classList.contains('is-open')) return;
    gsap.to('.phone', { y: 120, rotateY: 25, scale: 0.8, opacity: 0, duration: 0.45, ease: 'power3.in' });
    gsap.to('.player__backdrop', {
      opacity: 0, duration: 0.45, delay: 0.1,
      onComplete: () => { root.classList.remove('is-open'); document.body.classList.remove('cursor-in-frame'); root.setAttribute('aria-hidden', 'true'); frame.src = 'about:blank'; lenis?.start(); scene.state.paused = false; },
    });
  };
  frame.addEventListener('load', () => gsap.to(loading, { opacity: 0, duration: 0.4 }));
  // Inside the game the iframe shows its own cursor; hide ours there, show it everywhere else.
  frame.addEventListener('mouseenter', () => document.body.classList.add('cursor-in-frame'));
  frame.addEventListener('mouseleave', () => document.body.classList.remove('cursor-in-frame'));
  document.addEventListener('click', (e) => {
    const card = e.target.closest('[data-play]');
    if (card) return open(allGames[+card.dataset.play]);
    if (e.target.closest('[data-close]')) close();
    if (e.target.closest('[data-restart]') && current) { loading.style.opacity = 1; frame.src = BASE + current.play; sfx.click(); }
  });
  window.addEventListener('keydown', (e) => e.key === 'Escape' && close());
}

/* ------------------------------------------------------------
 * 6. Konami code
 * ---------------------------------------------------------- */
function initKonami(scene, burst) {
  const seq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let pos = 0;
  window.addEventListener('keydown', (e) => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    pos = k === seq[pos] ? pos + 1 : k === seq[0] ? 1 : 0;
    if (pos < seq.length) return;
    pos = 0;
    document.body.classList.toggle('rainbow');
    scene.setRainbow(document.body.classList.contains('rainbow'));
    for (let i = 0; i < 6; i++) setTimeout(() => burst.explode(Math.random() * innerWidth, Math.random() * innerHeight * 0.7, 60), i * 120);
    sfx.achievement();
    unlock('konami');
  });
}

/* ------------------------------------------------------------
 * 7. Scroll animations
 * ---------------------------------------------------------- */
function initScrollAnimations(sceneState) {
  gsap.to('.scroll-progress span', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => (sceneState.scroll = s.progress) });

  const nav = $('.nav');
  ScrollTrigger.create({ start: 120, end: 'max', onUpdate: (s) => nav.classList.toggle('nav--hidden', s.direction === 1) });

  gsap.to('.hero__title', { yPercent: -30, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  const track = $('.marquee__track');
  const skewTo = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3' });
  ScrollTrigger.create({ trigger: '.marquee', start: 'top bottom', end: 'bottom top', onUpdate: (s) => skewTo(gsap.utils.clamp(-12, 12, s.getVelocity() / -250)) });

  $$('.section__title, .more__title').forEach((el) => {
    const split = SplitText.create(el, { type: 'chars', mask: 'chars' });
    gsap.from(split.chars, { yPercent: 110, stagger: 0.03, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  const words = SplitText.create('.scrub-words', { type: 'words' }).words;
  gsap.fromTo(words, { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.about__text', start: 'top 80%', end: 'bottom 45%', scrub: true } });

  $$('[data-count]').forEach((el) => {
    const obj = { v: 0 };
    gsap.to(obj, { v: +el.dataset.count, duration: 1.8, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(obj.v).toLocaleString('en-US')), scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  gsap.from('.stat', { y: 60, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.stats', start: 'top 85%' } });

  // partners wall + blocks
  gsap.from('.wall__item', { y: 60, opacity: 0, stagger: 0.08, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.partner-wall', start: 'top 85%' } });
  $$('.partner').forEach((p) => {
    const name = $('.partner__name', p);
    // big outlined name fills with colour as you scroll past it
    gsap.fromTo(name, { '--fill': '0%' }, { '--fill': '100%', ease: 'none', scrollTrigger: { trigger: p, start: 'top 75%', end: 'top 25%', scrub: true } });
    gsap.from(name, { xPercent: -8, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from($$('.pcard', p), { y: 120, rotateX: -25, opacity: 0, stagger: 0.1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: $('.partner__games', p), start: 'top 85%' } });
  });
  if ($('.more__grid')) gsap.from('.more .pcard', { y: 80, opacity: 0, stagger: 0.06, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.more__grid', start: 'top 85%' } });

  gsap.fromTo('.process__line line', { strokeDashoffset: 100 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.process__list', start: 'top 70%', end: 'bottom 60%', scrub: true } });
  $$('.step').forEach((step) => {
    gsap.from($('.step__content', step), { x: 80, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: step, start: 'top 80%' } });
    gsap.from($('.step__dot', step), { scale: 0, duration: 0.8, ease: 'back.out(3)', scrollTrigger: { trigger: step, start: 'top 80%' } });
    ScrollTrigger.create({ trigger: step, start: 'top 60%', end: 'bottom 40%', toggleClass: 'is-active' });
  });

  gsap.from('.skill', { y: 70, opacity: 0, stagger: 0.08, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.skills__grid', start: 'top 85%' } });
  $$('.skill__bar span').forEach((bar) => gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: bar, start: 'top 92%' } }));

  $$('.split-contact').forEach((el, i) => {
    const split = SplitText.create(el, { type: 'chars' });
    if (el.classList.contains('gradient')) {
      const lerp = gsap.utils.interpolate(['#c6ff3d', '#3de0ff', '#7c5cff', '#ff5c8a']);
      split.chars.forEach((c, k) => (c.style.color = lerp(k / Math.max(1, split.chars.length - 1))));
    }
    gsap.from(split.chars, { yPercent: 120, rotate: 8, stagger: 0.025, duration: 1.1, ease: 'expo.out', delay: i * 0.12, scrollTrigger: { trigger: '.contact__title', start: 'top 80%' } });
  });
  gsap.from('.contact__row', { y: 30, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.contact__list', start: 'top 90%' } });
  gsap.from('.contact__cta', { scale: 0, rotate: -90, duration: 1.4, ease: 'elastic.out(1, 0.5)', scrollTrigger: { trigger: '.contact__cta', start: 'top 90%' } });

  // achievements on section enter
  $$('[data-ach]').forEach((sec) =>
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 60%',
      once: true,
      onEnter: () => {
        unlock(sec.dataset.ach);
        if (sec.dataset.ach === 'contact' && performance.now() - startTime < 25000) unlock('speed');
      },
    })
  );

  // particle morphs
  const offsets = { 0: 2.6, 1: -2.8, 2: 3, 3: -3.2, 4: 0 };
  $$('[data-morph]').forEach((sec) => {
    const morph = +sec.dataset.morph;
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 55%',
      end: 'bottom 45%',
      onToggle: (s) => {
        if (!s.isActive) return;
        gsap.to(sceneState, { morph, duration: 2, ease: 'power3.inOut', overwrite: 'auto' });
        sceneState.offsetX = window.innerWidth < 900 ? 0 : offsets[morph];
      },
    });
  });
}

/* ------------------------------------------------------------
 * 8. Intro
 * ---------------------------------------------------------- */
let startTime = Infinity;
function intro() {
  const count = $('.loader__count');
  const obj = { v: 0 };
  const nameSplits = $$('.split').map((el) => SplitText.create(el, { type: 'chars' }));
  const chars = nameSplits.flatMap((s) => s.chars);
  gsap.set(chars, { yPercent: 115 });
  gsap.set('.reveal-up', { y: 30, opacity: 0 });
  gsap.set('.nav', { yPercent: -120 });
  initHeroLetters(chars);

  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .to(obj, {
      v: 100,
      duration: reducedMotion ? 0.3 : 1.8,
      ease: 'power2.inOut',
      onUpdate: () => {
        count.textContent = String(Math.round(obj.v)).padStart(3, '0');
        gsap.set('.loader__bar span', { scaleX: obj.v / 100 });
      },
    })
    .add(() => document.fonts?.ready)
    .to('.loader__inner', { opacity: 0, y: -40, duration: 0.6, ease: 'power3.in' })
    .to('.loader', { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut' }, '-=0.1')
    .to(nameSplits[0].chars, { yPercent: 0, stagger: 0.05, duration: 1.4 }, '-=0.5')
    .to(nameSplits[1].chars, { yPercent: 0, stagger: 0.05, duration: 1.4 }, '-=1.2')
    .to('.reveal-up', { y: 0, opacity: 1, stagger: 0.08, duration: 1.2 }, '-=1.1')
    .to('.nav', { yPercent: 0, duration: 1.2 }, '-=1.2')
    .add(() => {
      $('.loader').remove();
      lenis?.start();
      document.body.classList.add('is-ready');
      startTime = performance.now();
      setTimeout(() => unlock('start'), 600);
    });
}

function initClock() {
  const el = $('[data-clock]');
  const tick = () => (el.textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Ho_Chi_Minh' }));
  tick();
  setInterval(tick, 10000);
}

// ------------------------------------------------------------
history.scrollRestoration = 'manual';
window.scrollTo(0, 0);
render();
const scene = createScene($('#webgl'), { reducedMotion });
const burst = createBurst($('#burst'), { reducedMotion });
document.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.player, button, a')) return;
  burst.explode(e.clientX, e.clientY, 22);
  sfx.click();
});
initScroll();
initCursor();
initMagnetic();
initScramble();
initSfxToggle();
initCopy();
initPlayer();
initKonami(scene, burst);
initClock();
setXp(false);
initScrollAnimations(scene.state);
intro();
window.addEventListener('load', () => ScrollTrigger.refresh());
