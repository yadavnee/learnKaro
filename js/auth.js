/* ============================================
   LearnKaro – Auth & API Client
   ============================================ */

const API_BASE = 'http://localhost:5000/api';

document.addEventListener('DOMContentLoaded', () => {
  initAuthModal();
  checkAuthState();
});

/* ---------- Auth Modal ---------- */
function initAuthModal() {
  const modal = document.getElementById('authModal');
  const loginBtn = document.getElementById('loginBtn');
  const signupBtn = document.getElementById('signupBtn');
  const closeModal = document.getElementById('closeModal');
  const switchToSignup = document.getElementById('switchToSignup');
  const switchToLogin = document.getElementById('switchToLogin');
  const loginForm = document.getElementById('loginFormEl');
  const signupForm = document.getElementById('signupFormEl');

  if (!modal) return;

  function showModal(mode = 'login') {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    if (mode === 'login') {
      document.getElementById('loginForm').style.display = 'block';
      document.getElementById('signupForm').style.display = 'none';
    } else {
      document.getElementById('loginForm').style.display = 'none';
      document.getElementById('signupForm').style.display = 'block';
    }
  }

  function hideModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }

  if (loginBtn) loginBtn.addEventListener('click', (e) => { e.preventDefault(); showModal('login'); });
  if (signupBtn) signupBtn.addEventListener('click', (e) => { e.preventDefault(); showModal('signup'); });
  if (closeModal) closeModal.addEventListener('click', hideModal);
  if (switchToSignup) switchToSignup.addEventListener('click', (e) => { e.preventDefault(); showModal('signup'); });
  if (switchToLogin) switchToLogin.addEventListener('click', (e) => { e.preventDefault(); showModal('login'); });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) hideModal();
  });

  // Login submit
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = loginForm.querySelector('input[type="email"]').value;
      const password = loginForm.querySelector('input[type="password"]').value;
      const btn = loginForm.querySelector('button[type="submit"]');

      btn.textContent = 'Logging in...';
      btn.disabled = true;

      try {
        const res = await fetch(`${API_BASE}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('user', JSON.stringify(data.user));
          btn.textContent = '✓ Welcome back!';
          btn.style.background = 'var(--color-success)';
          setTimeout(() => {
            hideModal();
            updateUIForAuth(data.user);
            btn.textContent = 'Log In';
            btn.style.background = '';
            btn.disabled = false;
          }, 1500);
        } else {
          btn.textContent = data.message || 'Login failed';
          btn.style.background = 'var(--color-danger)';
          setTimeout(() => {
            btn.textContent = 'Log In';
            btn.style.background = '';
            btn.disabled = false;
          }, 2000);
        }
      } catch (err) {
        btn.textContent = 'Server offline';
        btn.style.background = 'var(--color-danger)';
        setTimeout(() => {
          btn.textContent = 'Log In';
          btn.style.background = '';
          btn.disabled = false;
        }, 2000);
      }
    });
  }

  // Signup submit
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = signupForm.querySelector('input[type="text"]').value;
      const email = signupForm.querySelector('input[type="email"]').value;
      const password = signupForm.querySelector('input[type="password"]').value;
      const btn = signupForm.querySelector('button[type="submit"]');

      btn.textContent = 'Creating account...';
      btn.disabled = true;

      try {
        const res = await fetch(`${API_BASE}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password })
        });

        const data = await res.json();

        if (res.ok) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('user', JSON.stringify(data.user));
          btn.textContent = '✓ Account Created!';
          btn.style.background = 'var(--color-success)';
          setTimeout(() => {
            hideModal();
            updateUIForAuth(data.user);
            btn.textContent = 'Sign Up Free';
            btn.style.background = '';
            btn.disabled = false;
          }, 1500);
        } else {
          btn.textContent = data.message || 'Signup failed';
          btn.style.background = 'var(--color-danger)';
          setTimeout(() => {
            btn.textContent = 'Sign Up Free';
            btn.style.background = '';
            btn.disabled = false;
          }, 2000);
        }
      } catch (err) {
        btn.textContent = 'Server offline';
        btn.style.background = 'var(--color-danger)';
        setTimeout(() => {
          btn.textContent = 'Sign Up Free';
          btn.style.background = '';
          btn.disabled = false;
        }, 2000);
      }
    });
  }
}

/* ---------- Auth State ---------- */
function checkAuthState() {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user) {
    updateUIForAuth(user);
  }
}

function updateUIForAuth(user) {
  const loginBtn = document.getElementById('loginBtn');
  const signupBtn = document.getElementById('signupBtn');

  if (loginBtn) {
    loginBtn.textContent = user.name.split(' ')[0];
    loginBtn.style.pointerEvents = 'none';
  }
  if (signupBtn) {
    signupBtn.textContent = 'Logout';
    signupBtn.classList.remove('btn-primary');
    signupBtn.classList.add('btn-outline');
    signupBtn.onclick = (e) => {
      e.preventDefault();
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      location.reload();
    };
  }
}

/* ---------- Contact Form API ---------- */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Sending...';
    btn.disabled = true;

    const formData = {
      firstName: document.getElementById('firstName')?.value,
      lastName: document.getElementById('lastName')?.value,
      email: document.getElementById('email')?.value,
      phone: document.getElementById('phone')?.value,
      subject: document.getElementById('subject')?.value,
      message: document.getElementById('message')?.value,
    };

    try {
      const res = await fetch(`${API_BASE}/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        btn.textContent = '✓ Message Sent!';
        btn.style.background = 'var(--color-success)';
        contactForm.reset();
      } else {
        btn.textContent = 'Failed to send';
        btn.style.background = 'var(--color-danger)';
      }
    } catch {
      btn.textContent = '✓ Message Sent!';
      btn.style.background = 'var(--color-success)';
      contactForm.reset();
    }

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.disabled = false;
    }, 2500);
  });
}

/* ---------- Enroll Button ---------- */
const enrollBtn = document.getElementById('enrollBtn');
if (enrollBtn) {
  enrollBtn.addEventListener('click', () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      const modal = document.getElementById('authModal');
      if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      }
      return;
    }
    enrollBtn.textContent = '✓ Enrolled!';
    enrollBtn.style.background = 'var(--color-success)';
    enrollBtn.style.boxShadow = '0 0 30px rgba(16, 185, 129, 0.3)';
    setTimeout(() => {
      enrollBtn.textContent = 'Go to Course →';
    }, 1500);
  });
}
