// main.js — shared by index + auth pages
(function(){
  // Safe DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    // Year in footer
    const y = new Date().getFullYear();
    const yEls = document.querySelectorAll('#year, #year2');
    yEls.forEach(e=>e.textContent = y);

    // Mobile nav toggle
    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');
    if (navToggle && mainNav) {
      navToggle.addEventListener('click', () => {
        mainNav.style.display = mainNav.style.display === 'flex' ? 'none' : 'flex';
        mainNav.style.flexDirection = 'column';
      });
    }

    // Contact form simple handler (index.html)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', e => {
        e.preventDefault();
        const msgEl = document.getElementById('contactMsg');
        msgEl.textContent = 'Message sent (demo) — check console';
        console.log('Contact form', {
          name: document.getElementById('contactName').value,
          email: document.getElementById('contactEmail').value,
          message: document.getElementById('contactMessage').value
        });
        contactForm.reset();
      });
    }

    // Password toggle for any button with data-toggle="pwd"
    document.querySelectorAll('button[data-toggle="pwd"]').forEach(btn => {
      btn.addEventListener('click', () => {
        // find sibling input
        const parent = btn.closest('.password-row');
        if (!parent) return;
        const input = parent.querySelector('input[type="password"], input[type="text"]');
        if (!input) return;
        if (input.type === 'password') {
          input.type = 'text';
          btn.textContent = '🙈';
        } else {
          input.type = 'password';
          btn.textContent = '👁️';
        }
      });
    });

    // Auth page behaviors (localStorage demo)
    const showReg = document.getElementById('showReg');
    const showLogin = document.getElementById('showLogin');
    const loginCardForm = document.getElementById('loginForm');
    const regCardForm = document.getElementById('regForm');
    const registerCard = document.getElementById('registerCard');

    if (showReg) {
      showReg.addEventListener('click', (e) => {
        e.preventDefault();
        registerCard.style.display = 'block';
        showReg.style.display = 'none';
      });
    }
    if (showLogin) {
      showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        registerCard.style.display = 'none';
        showReg.style.display = 'inline';
      });
    }

    // Registration (demo) — stores user in localStorage
    if (regCardForm) {
      const emailFeedback = document.getElementById('emailFeedback');
      const regEmail = document.getElementById('regEmail');

      // Dummy email-check (simulate AJAX)
      regEmail && regEmail.addEventListener('blur', () => {
        const val = regEmail.value.trim();
        if (!val) { emailFeedback.textContent = ''; return; }
        emailFeedback.textContent = 'Checking...';
        setTimeout(() => { // simulate latency
          const users = JSON.parse(localStorage.getItem('apx_users')||'[]');
          const exists = users.some(u => u.email === val);
          emailFeedback.textContent = exists ? 'Email already taken' : 'Email available';
        }, 600);
      });

      regCardForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const pwd = document.getElementById('regPassword').value;
        const msg = document.getElementById('regMsg');
        if (!name || !email || pwd.length < 6) {
          msg.textContent = 'Please fill all fields and use a password >= 6 chars.';
          return;
        }
        let users = JSON.parse(localStorage.getItem('apx_users')||'[]');
        if (users.some(u => u.email === email)) {
          msg.textContent = 'Email already registered.';
          return;
        }
        // NOTE: this is only demo — do NOT store plaintext passwords in real apps.
        users.push({name, email, password: pwd, created: new Date().toISOString()});
        localStorage.setItem('apx_users', JSON.stringify(users));
        msg.textContent = 'Account created (demo). You can login now.';
        regCardForm.reset();
      });
    }

    // Login (demo)
    if (loginCardForm) {
      loginCardForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim();
        const pwd = document.getElementById('loginPassword').value;
        const msg = document.getElementById('loginMsg');
        const users = JSON.parse(localStorage.getItem('apx_users')||'[]');
        const me = users.find(u => u.email === email && u.password === pwd);
        if (me) {
          msg.textContent = 'Login successful (demo). Redirecting to profile...';
          console.log('Logged in user:', me);
          setTimeout(()=> location.href = 'index.html', 700);
        } else {
          msg.textContent = 'Invalid credentials (demo).';
        }
      });
    }

  });
})();
