/* ============================================================
   MÚSICA COM IA — login.js
   ============================================================ */

/* ── MOSTRAR / ESCONDER SENHA ── */
const togglePw   = document.getElementById('toggle-pw');
const senhaInput = document.getElementById('senha');
const eyeIcon    = document.getElementById('eye-icon');

if (togglePw) {
  togglePw.addEventListener('click', () => {
    const visible = senhaInput.type === 'text';
    senhaInput.type = visible ? 'password' : 'text';
    eyeIcon.innerHTML = visible
      ? '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>'
      : '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>';
  });
}

/* ── LOGIN → DASHBOARD ── */
const loginForm = document.getElementById('login-form');
const btnLogin  = document.getElementById('btn-login');
const btnText   = document.getElementById('btn-text');

if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();

    btnText.textContent = 'Entrando...';
    btnLogin.disabled = true;

    // Salva sessão simples
    localStorage.setItem('musicia_email', email);
    localStorage.setItem('musicia_logado', 'true');

    // TODO: conectar à sua API de autenticação aqui
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1200);
  });
}