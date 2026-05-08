/* ============================================================
   AETHER LOGIN — script.js
   ============================================================ */

/* ── Particles ─────────────────────────────────────────────── */
(function spawnParticles() {
  const container = document.getElementById('particles');
  const colors = ['#a78bfa', '#38bdf8', '#f472b6', '#818cf8', '#34d399'];
  const count = 28;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size = Math.random() * 4 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const dur = Math.random() * 10 + 7;
    const delay = Math.random() * 12;
    const opacity = Math.random() * 0.35 + 0.1;

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      bottom: -10px;
      background: ${color};
      box-shadow: 0 0 ${size * 3}px ${color};
      --dur: ${dur}s;
      --delay: ${delay}s;
      --op: ${opacity};
    `;

    container.appendChild(p);
  }
})();

/* ── Toggle password visibility ────────────────────────────── */
const toggleBtn  = document.getElementById('togglePassword');
const passwordEl = document.getElementById('password');
const eyeIcon    = document.getElementById('eyeIcon');

const eyeOpen = `
  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
  <circle cx="12" cy="12" r="3"/>
`;
const eyeClosed = `
  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
  <line x1="1" y1="1" x2="23" y2="23"/>
`;

toggleBtn.addEventListener('click', () => {
  const isPassword = passwordEl.type === 'password';
  passwordEl.type = isPassword ? 'text' : 'password';
  eyeIcon.innerHTML = isPassword ? eyeClosed : eyeOpen;
  toggleBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
});

/* ── Ripple effect on button ────────────────────────────────── */
function addRipple(btn, e) {
  const rect   = btn.getBoundingClientRect();
  const size   = Math.max(rect.width, rect.height);
  const x      = e.clientX - rect.left - size / 2;
  const y      = e.clientY - rect.top  - size / 2;

  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.cssText = `
    width: ${size}px;
    height: ${size}px;
    left: ${x}px;
    top: ${y}px;
  `;

  btn.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}

document.querySelectorAll('.btn-login, .btn-social').forEach(btn => {
  btn.addEventListener('click', e => addRipple(btn, e));
});

/* ── Form validation ────────────────────────────────────────── */
const form          = document.getElementById('loginForm');
const emailInput    = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError    = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const emailGroup    = document.getElementById('emailGroup');
const passwordGroup = document.getElementById('passwordGroup');
const btnLogin      = document.getElementById('btnLogin');

function showError(input, group, errorEl, message) {
  input.classList.add('error');
  errorEl.textContent = '⚠ ' + message;
  errorEl.classList.add('visible');
  group.classList.add('shake');
  group.addEventListener('animationend', () => group.classList.remove('shake'), { once: true });
}

function clearError(input, errorEl) {
  input.classList.remove('error');
  errorEl.textContent = '';
  errorEl.classList.remove('visible');
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function validatePassword(value) {
  return value.length >= 6;
}

/* Live validation on blur */
emailInput.addEventListener('blur', () => {
  if (emailInput.value && !validateEmail(emailInput.value)) {
    showError(emailInput, emailGroup, emailError, 'Please enter a valid email address.');
  } else {
    clearError(emailInput, emailError);
  }
});

passwordInput.addEventListener('blur', () => {
  if (passwordInput.value && !validatePassword(passwordInput.value)) {
    showError(passwordInput, passwordGroup, passwordError, 'Password must be at least 6 characters.');
  } else {
    clearError(passwordInput, passwordError);
  }
});

/* Clear errors on input */
emailInput.addEventListener('input', () => clearError(emailInput, emailError));
passwordInput.addEventListener('input', () => clearError(passwordInput, passwordError));

/* ── Form submit ────────────────────────────────────────────── */
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  let valid = true;

  if (!emailInput.value.trim()) {
    showError(emailInput, emailGroup, emailError, 'Email address is required.');
    valid = false;
  } else if (!validateEmail(emailInput.value)) {
    showError(emailInput, emailGroup, emailError, 'Please enter a valid email address.');
    valid = false;
  }

  if (!passwordInput.value) {
    showError(passwordInput, passwordGroup, passwordError, 'Password is required.');
    valid = false;
  } else if (!validatePassword(passwordInput.value)) {
    showError(passwordInput, passwordGroup, passwordError, 'Password must be at least 6 characters.');
    valid = false;
  }

  if (!valid) return;

  /* Simulate async login */
  btnLogin.classList.add('loading');
  btnLogin.disabled = true;

  await new Promise(resolve => setTimeout(resolve, 1800));

  btnLogin.classList.remove('loading');
  btnLogin.disabled = false;

  showToast();
});

/* ── Toast ──────────────────────────────────────────────────── */
function showToast() {
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

/* ── Social button hover glow ───────────────────────────────── */
document.querySelectorAll('.btn-social').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  });
});

/* ── Input focus — subtle card glow ────────────────────────── */
const card = document.getElementById('loginCard');

[emailInput, passwordInput].forEach(input => {
  input.addEventListener('focus', () => {
    card.style.boxShadow = '0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06), 0 0 60px rgba(167,139,250,0.08)';
  });
  input.addEventListener('blur', () => {
    card.style.boxShadow = '';
  });
});
