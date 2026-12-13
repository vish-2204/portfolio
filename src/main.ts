import './fonts.css';
import './style.css';
import { projects } from './projects';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionOn = () => !reduceMotion.matches;

/* ---------- Year ---------- */
const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

/* ---------- Mobile menu ---------- */
const menuToggle = document.querySelector<HTMLButtonElement>('.menu-toggle')!;
const mobileNav = document.querySelector<HTMLElement>('#mobile-nav')!;
function setMenu(open: boolean) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mobileNav.hidden = !open;
  document.body.classList.toggle('menu-open', open);
}
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) { setMenu(false); menuToggle.focus(); }
});

/* ---------- Scroll progress + header state ---------- */
const progress = document.querySelector<HTMLElement>('.scroll-progress span')!;
const header = document.querySelector<HTMLElement>('.site-header')!;
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  header.classList.toggle('scrolled', scrollY > 20);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Active nav link ---------- */
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.nav a')];
const sectionObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    navLinks.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
  }
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));

/* ---------- Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
  }
}, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

/* ---------- Role typer ---------- */
const roles = ['evaluates coding agents', 'builds RL environments', 'designs multimodal benchmarks', 'fine-tunes LLMs', 'ships agentic apps'];
const typer = document.querySelector<HTMLElement>('#role-typer')!;
let roleIndex = 0;
let typerTimer = 0;
function typeRole(text: string, i = 0) {
  typer.textContent = text.slice(0, i);
  if (i < text.length) { typerTimer = window.setTimeout(() => typeRole(text, i + 1), 45); return; }
  typerTimer = window.setTimeout(() => eraseRole(text, text.length), 2200);
}
function eraseRole(text: string, i: number) {
  typer.textContent = text.slice(0, i);
  if (i > 0) { typerTimer = window.setTimeout(() => eraseRole(text, i - 1), 22); return; }
  roleIndex = (roleIndex + 1) % roles.length;
  typerTimer = window.setTimeout(() => typeRole(roles[roleIndex]), 250);
}
function startTyper() {
  clearTimeout(typerTimer);
  if (motionOn()) typerTimer = window.setTimeout(() => eraseRole(roles[0], roles[0].length), 2200);
  else typer.textContent = roles[0];
}
startTyper();

/* ---------- Terminal ---------- */
type Line = { text: string; cls?: string; delay: number };
const script: Line[] = [
  { text: '$ harbor run multi-swe/rust-1042 --agent openhands', cls: 't-cmd', delay: 300 },
  { text: '→ building image  rust-1042:latest  ✓ 14.2s', cls: 't-dim', delay: 650 },
  { text: '→ agent reads the task prompt', cls: 't-dim', delay: 500 },
  { text: '  tool_call  read_file("src/parser.rs")', cls: 't-tool', delay: 550 },
  { text: '  tool_call  edit_file("src/parser.rs", +12 −3)', cls: 't-tool', delay: 600 },
  { text: '  tool_call  run_tests()', cls: 't-tool', delay: 700 },
  { text: '→ verifier: 41/41 tests passed', cls: 't-ok', delay: 800 },
  { text: '→ oracle diff matches       ✓', cls: 't-ok', delay: 450 },
  { text: '→ judge score 0.94 · tokens 182k · cost $0.18', cls: 't-accent', delay: 600 },
  { text: '✔ result saved: reproducible, verifiable', cls: 't-ok', delay: 500 },
];
const terminal = document.querySelector<HTMLElement>('#terminal-body')!;
let terminalTimers: number[] = [];
function renderTerminal(instant: boolean) {
  terminalTimers.forEach(clearTimeout);
  terminalTimers = [];
  terminal.textContent = '';
  if (instant) {
    for (const line of script) appendLine(line);
    return;
  }
  let at = 0;
  for (const line of script) {
    at += line.delay;
    terminalTimers.push(window.setTimeout(() => appendLine(line), at));
  }
}
function appendLine(line: Line) {
  const row = document.createElement('span');
  row.className = `t-line ${line.cls ?? ''}`;
  row.textContent = line.text;
  terminal.append(row, '\n');
}
const terminalFigure = document.querySelector('.terminal')!;
let terminalPlayed = false;
new IntersectionObserver(entries => {
  if (entries[0]?.isIntersecting && !terminalPlayed) { terminalPlayed = true; renderTerminal(!motionOn()); }
}, { threshold: .3 }).observe(terminalFigure);
document.querySelector('.terminal-replay')!.addEventListener('click', () => renderTerminal(!motionOn()));

/* ---------- Background network ---------- */
const canvas = document.querySelector<HTMLCanvasElement>('#network')!;
const ctx = canvas.getContext('2d');
type Particle = { x: number; y: number; vx: number; vy: number };
let nodes: Particle[] = [];
let frame = 0;
const pointer = { x: -9999, y: -9999 };
function sizeCanvas() {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * ratio;
  canvas.height = innerHeight * ratio;
  ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
  const count = Math.round(Math.min(90, (innerWidth * innerHeight) / 18000));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    vx: (Math.random() - .5) * .3,
    vy: (Math.random() - .5) * .3,
  }));
}
function drawNetwork() {
  if (!ctx) return;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  const reach = 140;
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < reach) {
        ctx.strokeStyle = `rgba(124, 247, 195, ${(1 - d / reach) * .16})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
    const near = Math.hypot(a.x - pointer.x, a.y - pointer.y) < 160;
    ctx.fillStyle = near ? 'rgba(124, 247, 195, .9)' : 'rgba(160, 175, 195, .45)';
    ctx.beginPath(); ctx.arc(a.x, a.y, near ? 2.2 : 1.4, 0, Math.PI * 2); ctx.fill();
  }
}
function step() {
  for (const n of nodes) {
    const dx = n.x - pointer.x;
    const dy = n.y - pointer.y;
    const d = Math.hypot(dx, dy);
    if (d < 120 && d > 0) { n.vx += (dx / d) * .02; n.vy += (dy / d) * .02; }
    n.vx = Math.max(-.6, Math.min(.6, n.vx * .995));
    n.vy = Math.max(-.6, Math.min(.6, n.vy * .995));
    n.x += n.vx; n.y += n.vy;
    if (n.x < 0 || n.x > innerWidth) n.vx *= -1;
    if (n.y < 0 || n.y > innerHeight) n.vy *= -1;
  }
  drawNetwork();
  frame = requestAnimationFrame(step);
}
function startNetwork() {
  cancelAnimationFrame(frame);
  sizeCanvas();
  if (motionOn() && !document.hidden) frame = requestAnimationFrame(step);
  else drawNetwork();
}
addEventListener('resize', () => startNetwork());
addEventListener('pointermove', event => { pointer.x = event.clientX; pointer.y = event.clientY; }, { passive: true });
document.addEventListener('visibilitychange', () => startNetwork());
startNetwork();

reduceMotion.addEventListener('change', () => { startNetwork(); startTyper(); });

/* ---------- Work tabs ---------- */
const tabs = [...document.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
function selectTab(tab: HTMLButtonElement, focus = false) {
  for (const t of tabs) {
    const selected = t === tab;
    t.setAttribute('aria-selected', String(selected));
    t.tabIndex = selected ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')!)!.hidden = !selected;
  }
  if (focus) tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', event => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (event.key in keys) {
      event.preventDefault();
      selectTab(tabs[(i + keys[event.key] + tabs.length) % tabs.length], true);
    } else if (event.key === 'Home') { event.preventDefault(); selectTab(tabs[0], true); }
    else if (event.key === 'End') { event.preventDefault(); selectTab(tabs[tabs.length - 1], true); }
  });
});

/* ---------- Project filters ---------- */
const filterButtons = [...document.querySelectorAll<HTMLButtonElement>('.filter')];
const cards = [...document.querySelectorAll<HTMLElement>('.project-card')];
const filterStatus = document.querySelector('#filter-status')!;
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter!;
  filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  let shown = 0;
  for (const card of cards) {
    const show = filter === 'all' || card.dataset.filter === filter;
    card.hidden = !show;
    if (show) { shown++; card.classList.add('visible'); }
  }
  filterStatus.textContent = `${shown} project${shown === 1 ? '' : 's'} shown.`;
}));

/* ---------- Card spotlight ---------- */
cards.forEach(card => card.addEventListener('pointermove', event => {
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  card.style.setProperty('--my', `${event.clientY - rect.top}px`);
}));

/* ---------- Project dialog ---------- */
const dialog = document.querySelector<HTMLDialogElement>('.project-dialog')!;
const dialogBody = dialog.querySelector<HTMLElement>('.dialog-body')!;
let opener: HTMLElement | null = null;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...children: (Node | string)[]) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}
function link(href: string, label: string, className: string) {
  return el('a', { href, target: '_blank', rel: 'noreferrer', className }, label);
}

document.querySelectorAll<HTMLButtonElement>('.project-open').forEach(button => button.addEventListener('click', () => {
  const project = projects.find(p => p.id === button.dataset.project);
  if (!project) return;
  opener = button;
  const actions = el('div', { className: 'dialog-actions' });
  if (project.live) actions.append(link(project.live, 'Open the live app ↗', 'btn btn-primary btn-sm'));
  if (project.source) actions.append(link(project.source, 'View source on GitHub ↗', 'btn btn-ghost btn-sm'));
  actions.append(el('a', { className: 'text-link', href: `mailto:vishakhabisen17@gmail.com?subject=${encodeURIComponent(`About ${project.title}`)}` }, 'Ask me about it ↗'));
  dialogBody.replaceChildren(
    el('p', { className: 'eyebrow mono' }, `${project.index} / ${project.kicker}`),
    el('h2', { id: 'dialog-title' }, project.title),
    el('p', { className: 'dialog-tagline gradient-text' }, project.tagline),
    el('div', { className: 'chips' }, ...project.tags.map(tag => el('span', {}, tag))),
    el('h3', {}, 'What it is'),
    el('p', {}, project.overview),
    el('h3', {}, 'How it works'),
    el('p', {}, project.approach),
    el('ol', { className: 'dialog-flow mono' }, ...project.flow.map(step => el('li', {}, step))),
    ...(project.note ? [el('p', { className: 'dialog-note' }, project.note)] : []),
    actions,
  );
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('dialog-open');
}));
function closeDialog() { dialog.close(); }
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  opener?.focus({ preventScroll: true });
});
dialog.querySelector('.dialog-close')!.addEventListener('click', closeDialog);
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeDialog();
});

/* ---------- Copy email ---------- */
const copyButton = document.querySelector<HTMLButtonElement>('.copy-email')!;
const copyStatus = document.querySelector<HTMLElement>('.copy-status')!;
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.email!);
    copyStatus.textContent = 'Copied ✓';
  } catch {
    copyStatus.textContent = 'Copy failed — select the address instead';
  }
  window.setTimeout(() => { copyStatus.textContent = ''; }, 2500);
});
