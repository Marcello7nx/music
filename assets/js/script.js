/* ============================================================
   MÚSICA COM IA — script.js (Landing Page)
   ============================================================ */

/* ── MÁSCARA WHATSAPP ── */
const wpp = document.getElementById('whatsapp');
if (wpp) {
  wpp.addEventListener('input', function () {
    let v = this.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 6)      v = '(' + v.slice(0,2) + ') ' + v.slice(2,7) + '-' + v.slice(7);
    else if (v.length > 2) v = '(' + v.slice(0,2) + ') ' + v.slice(2);
    else if (v.length > 0) v = '(' + v;
    this.value = v;
  });
}

/* ── CADASTRO → REDIRECIONA PARA DASHBOARD ── */
const form    = document.getElementById('lead-form');
const success = document.getElementById('form-success');
const btnText = document.getElementById('btn-cadastro-text');
const btn     = document.getElementById('btn-cadastro');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Salva o nome do usuário no localStorage para usar no dashboard
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    localStorage.setItem('musicia_nome', nome);
    localStorage.setItem('musicia_email', email);
    localStorage.setItem('musicia_logado', 'true');

    // Loading state
    btn.disabled = true;
    btnText.textContent = 'Criando sua conta...';

    // Mostra sucesso e redireciona
    setTimeout(() => {
      form.style.display = 'none';
      success.style.display = 'block';
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1500);
    }, 1200);
  });
}

/* ── SCROLL SUAVE ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});