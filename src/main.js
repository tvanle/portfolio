import 'lenis/dist/lenis.css';
import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { createScene } from './scene.js';
import { profile, socials, marquee, stats, projects, process, skills } from './data.js';

gsap.registerPlugin(ScrollTrigger, SplitText);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;

/* ------------------------------------------------------------
 * 1. Render content from data.js
 * ---------------------------------------------------------- */
function render() {
  $$('[data-name]').forEach((el) => (el.textContent = profile.name[+el.dataset.name]));
  $('[data-role]').textContent = profile.role;
  $('[data-tagline]').textContent = profile.tagline;
  $('[data-short]').textContent = profile.short;
  $('[data-fullname]').textContent = profile.name.join(' ');
  $('[data-location]').textContent = profile.location;
  $('[data-year]').textContent = new Date().getFullYear();
  $('[data-email-link]').href = `mailto:${profile.email}`;

  const mq = marquee.map((m) => `<span>${m}</span><i>✦</i>`).join('');
  $$('[data-marquee]').forEach((el) => (el.innerHTML = mq));

  $('[data-stats]').innerHTML = stats
    .map(
      (s) => `<div class="stat">
        <div class="stat__value"><span data-count="${s.value}">0</span><small>${s.suffix}</small></div>
        <div class="stat__label mono">${s.label}</div>
      </div>`
    )
    .join('');

  $('[data-projects]').innerHTML =
    projects
      .map(
        (p, i) => `<a class="card" href="${p.url}" ${p.url.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} data-cursor="View" style="--c1:${p.colors[0]};--c2:${p.colors[1]}">
        <div class="card__inner">
          <div class="card__art">
            <div class="card__orb"></div>
            <div class="card__grid"></div>
            <span class="card__num">${String(i + 1).padStart(2, '0')}</span>
            <span class="card__genre mono">${p.genre}</span>
            <div class="card__phone"><div class="card__screen"><span class="card__tap"></span></div></div>
          </div>
          <div class="card__body">
            <h3 class="card__title">${p.title}</h3>
            <p class="card__desc">${p.desc}</p>
            <div class="card__tags">${p.tags.map((t) => `<span>${t}</span>`).join('')}</div>
            <div class="card__meta mono">${p.meta.map(([k, v]) => `<span>${k}<b>${v}</b></span>`).join('')}</div>
          </div>
          <div class="card__glare"></div>
        </div>
      </a>`
      )
      .join('') + `<div class="card card--end"><p class="mono">More levels<br/>coming soon</p><span class="card__end-icon">▶</span></div>`;

  $('[data-process]').innerHTML = process
    .map(
      (p, i) => `<div class="step">
        <div class="step__dot"><span>${i + 1}</span></div>
        <div class="step__content">
          <span class="mono step__label">Stage ${String(i + 1).padStart(2, '0')}</span>
          <h3 class="step__title">${p.title}</h3>
          <p class="step__text">${p.text}</p>
        </div>
      </div>`
    )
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

  $('[data-socials]').innerHTML = socials
    .map((s) => `<a href="${s.url}" class="social magnetic scramble" ${s.url.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${s.label}</a>`)
    .join('');
}

/* ------------------------------------------------------------
 * 2. Smooth scroll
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
  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const target = $(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      lenis ? lenis.scrollTo(target, { duration: 1.6 }) : target.scrollIntoView({ behavior: 'smooth' });
    })
  );
}

/* ------------------------------------------------------------
 * 3. Cursor + magnetic + scramble + tilt
 * ---------------------------------------------------------- */
function initCursor() {
  if (!finePointer) return document.body.classList.add('no-cursor');
  const ring = $('.cursor__ring');
  const dot = $('.cursor__dot');
  const label = $('.cursor__label');
  const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
  const dx = gsap.quickTo(dot, 'x', { duration: 0.08 });
  const dy = gsap.quickTo(dot, 'y', { duration: 0.08 });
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
        el.textContent = original
          .split('')
          .map((c, i) => (c === ' ' ? ' ' : i < frame / 2 ? original[i] : chars[(Math.random() * chars.length) | 0]))
          .join('');
        if (frame / 2 < original.length) { frame++; raf = requestAnimationFrame(tick); }
        else el.textContent = original;
      };
      tick();
    });
  });
}

function initTilt() {
  if (!finePointer) return;
  $$('.card:not(.card--end)').forEach((card) => {
    const inner = $('.card__inner', card);
    const rX = gsap.quickTo(inner, 'rotationX', { duration: 0.6, ease: 'power3' });
    const rY = gsap.quickTo(inner, 'rotationY', { duration: 0.6, ease: 'power3' });
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      rY((px - 0.5) * 14);
      rX((0.5 - py) * 14);
      inner.style.setProperty('--gx', `${px * 100}%`);
      inner.style.setProperty('--gy', `${py * 100}%`);
    });
    card.addEventListener('pointerleave', () => { rX(0); rY(0); });
  });
}

/* ------------------------------------------------------------
 * 4. Scroll animations
 * ---------------------------------------------------------- */
function initScrollAnimations(sceneState) {
  // progress bar
  gsap.to('.scroll-progress span', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => (sceneState.scroll = s.progress) });

  // hide nav on scroll down
  const nav = $('.nav');
  ScrollTrigger.create({
    start: 120,
    end: 'max',
    onUpdate: (s) => nav.classList.toggle('nav--hidden', s.direction === 1),
  });

  // hero parallax out
  gsap.to('.hero__title', { yPercent: -30, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // marquee: skew + speed with scroll velocity
  const track = $('.marquee__track');
  const skewTo = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3' });
  ScrollTrigger.create({
    trigger: '.marquee',
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (s) => skewTo(gsap.utils.clamp(-12, 12, s.getVelocity() / -250)),
  });

  // section heads
  $$('.section__title').forEach((el) => {
    const split = SplitText.create(el, { type: 'chars', mask: 'chars' });
    gsap.from(split.chars, { yPercent: 110, stagger: 0.03, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  // about: word-by-word scrub
  const words = SplitText.create('.scrub-words', { type: 'words' }).words;
  gsap.fromTo(words, { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.about__text', start: 'top 80%', end: 'bottom 45%', scrub: true } });

  // counters
  $$('[data-count]').forEach((el) => {
    const obj = { v: 0 };
    gsap.to(obj, {
      v: +el.dataset.count,
      duration: 1.8,
      ease: 'power2.out',
      onUpdate: () => (el.textContent = Math.round(obj.v)),
      scrollTrigger: { trigger: el, start: 'top 90%' },
    });
  });
  gsap.from('.stat', { y: 60, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.stats', start: 'top 85%' } });

  // work: horizontal pinned scroll (desktop) / stacked (mobile)
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const trackEl = $('.work__track');
    const dist = () => trackEl.scrollWidth - window.innerWidth + 80;
    const tween = gsap.to(trackEl, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: {
        trigger: '.work',
        pin: '.work__pin',
        start: 'top top',
        end: () => '+=' + dist(),
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (s) => gsap.set('.work__progress span', { scaleX: s.progress }),
      },
    });
    // each card's art drifts (parallax inside the horizontal scroll)
    $$('.card__art .card__orb').forEach((orb) => {
      gsap.fromTo(orb, { xPercent: -25 }, { xPercent: 25, ease: 'none', scrollTrigger: { trigger: orb.closest('.card'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
    });
    return () => gsap.set(trackEl, { clearProps: 'transform' });
  });
  mm.add('(max-width: 899px)', () => {
    $$('.card').forEach((c) => gsap.from(c, { y: 80, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 90%' } }));
  });

  // process: line draw + steps
  gsap.fromTo('.process__line line', { strokeDashoffset: 100 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.process__list', start: 'top 70%', end: 'bottom 60%', scrub: true } });
  $$('.step').forEach((step) => {
    gsap.from(step.querySelector('.step__content'), { x: 80, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: step, start: 'top 80%' } });
    gsap.from(step.querySelector('.step__dot'), { scale: 0, duration: 0.8, ease: 'back.out(3)', scrollTrigger: { trigger: step, start: 'top 80%' } });
    ScrollTrigger.create({ trigger: step, start: 'top 60%', end: 'bottom 40%', toggleClass: 'is-active' });
  });

  // skills: cards + XP bars
  gsap.from('.skill', { y: 70, opacity: 0, rotateX: -30, stagger: 0.08, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.skills__grid', start: 'top 85%' } });
  $$('.skill__bar span').forEach((bar) =>
    gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: bar, start: 'top 92%' } })
  );

  // contact title
  $$('.split-contact').forEach((el, i) => {
    const split = SplitText.create(el, { type: 'chars' });
    // gradient text can't survive splitting -> colour each char along the gradient
    if (el.classList.contains('gradient')) {
      const lerp = gsap.utils.interpolate(['#c6ff3d', '#3de0ff', '#7c5cff', '#ff5c8a']);
      split.chars.forEach((c, k) => (c.style.color = lerp(k / Math.max(1, split.chars.length - 1))));
    }
    gsap.from(split.chars, { yPercent: 120, rotate: 8, stagger: 0.025, duration: 1.1, ease: 'expo.out', delay: i * 0.12, scrollTrigger: { trigger: '.contact__title', start: 'top 80%' } });
  });
  gsap.from('.contact__cta', { scale: 0, rotate: -90, duration: 1.4, ease: 'elastic.out(1, 0.5)', scrollTrigger: { trigger: '.contact__cta', start: 'top 90%' } });

  // particles: morph + move per section (created last so pin spacing is known)
  const offsets = { 0: 2.6, 1: -2.8, 2: 0, 3: -3.2, 4: 0 };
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
 * 5. Loader + intro
 * ---------------------------------------------------------- */
function intro() {
  const count = $('.loader__count');
  const obj = { v: 0 };
  const nameSplits = $$('.split').map((el) => SplitText.create(el, { type: 'chars' }));
  gsap.set(nameSplits.flatMap((s) => s.chars), { yPercent: 115 });
  gsap.set('.reveal-up', { y: 30, opacity: 0 });
  gsap.set('.nav', { yPercent: -120 });

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.to(obj, {
    v: 100,
    duration: reducedMotion ? 0.3 : 2,
    ease: 'power2.inOut',
    onUpdate: () => {
      count.textContent = String(Math.round(obj.v)).padStart(3, '0');
      gsap.set('.loader__bar span', { scaleX: obj.v / 100 });
    },
  })
    .add(() => document.fonts?.ready)
    .to('.loader__inner', { opacity: 0, y: -40, duration: 0.6, ease: 'power3.in' })
    .to('.loader', { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut' }, '-=0.1')
    .to(nameSplits[0].chars, { yPercent: 0, stagger: 0.04, duration: 1.4 }, '-=0.5')
    .to(nameSplits[1].chars, { yPercent: 0, stagger: 0.04, duration: 1.4 }, '-=1.2')
    .to('.reveal-up', { y: 0, opacity: 1, stagger: 0.08, duration: 1.2 }, '-=1.1')
    .to('.nav', { yPercent: 0, duration: 1.2 }, '-=1.2')
    .add(() => {
      $('.loader').remove();
      lenis?.start();
      document.body.classList.add('is-ready');
    });
}

/* ------------------------------------------------------------
 * 6. Misc
 * ---------------------------------------------------------- */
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
const { state } = createScene($('#webgl'), { reducedMotion });
initScroll();
initCursor();
initMagnetic();
initScramble();
initTilt();
initClock();
initScrollAnimations(state);
intro();
window.addEventListener('load', () => ScrollTrigger.refresh());
