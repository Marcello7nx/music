/* ============================================================
   MÚSICA COM IA — dashboard.js
   ============================================================ */

/* ── CARREGA NOME DO USUÁRIO ── */
const nome  = localStorage.getItem('musicia_nome') || 'Aluno';
const email = localStorage.getItem('musicia_email') || '';

const welcomeTitle = document.getElementById('welcome-title');
const userAvatar   = document.getElementById('user-avatar');

if (welcomeTitle) {
  const firstName = nome.split(' ')[0];
  welcomeTitle.textContent = `Olá, ${firstName}! 👋`;
}
if (userAvatar) {
  const initials = nome.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  userAvatar.textContent = initials || '?';
}

/* ── PROGRESSO (simulado — conecte ao seu backend) ── */
const progressBar  = document.getElementById('progress-bar');
const progressPct  = document.getElementById('progress-pct');
const progressMeta = document.getElementById('progress-meta-text');

// Calcula progresso baseado em aulas concluídas (exemplo fixo)
// Módulo 01: 2 de 5 concluídas | Módulo 02: 0 de 6 | Módulo 03: 0 de 8
const totalAulas     = 19;
const aulasFeitas    = 2;
const pct            = Math.round((aulasFeitas / totalAulas) * 100);

window.addEventListener('load', () => {
  setTimeout(() => {
    if (progressBar)  progressBar.style.width = pct + '%';
    if (progressPct)  progressPct.textContent  = pct + '%';
    if (progressMeta) progressMeta.textContent = `${aulasFeitas} de ${totalAulas} aulas concluídas`;
  }, 300);
});

/* ── EXPANDIR / RECOLHER MÓDULOS ── */
function toggleLessons(modNum) {
  const list = document.getElementById(`lessons-${modNum}`);
  if (!list) return;
  list.classList.toggle('hidden');
}

// Clique nos módulos não bloqueados
document.querySelectorAll('.module-row:not(.module-row--locked)').forEach(row => {
  row.addEventListener('click', function () {
    const modNum = this.id.replace('mod-', '');
    toggleLessons(modNum);
  });
});

// Expande o módulo 1 por padrão (em andamento)
document.getElementById('lessons-1')?.classList.remove('hidden');

/* ── MODAL DE AULA ── */
const overlay    = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');

function openModal(title, moduleTag) {
  document.getElementById('modal-title').textContent      = title || 'Aula';
  document.getElementById('modal-module-tag').textContent = moduleTag || '';
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

if (modalClose) modalClose.addEventListener('click', closeModal);
if (overlay) {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* ── SIDEBAR: DESTAQUE NO ITEM ATIVO ── */
document.querySelectorAll('.nav-item:not(.nav-item--logout)').forEach(item => {
  item.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    this.classList.add('active');
  });
});

/* ── SAIR: LIMPA SESSÃO ── */
const btnSair = document.getElementById('btn-sair');
if (btnSair) {
  btnSair.addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('musicia_logado');
    localStorage.removeItem('musicia_nome');
    localStorage.removeItem('musicia_email');
    window.location.href = 'login.html';
  });
}