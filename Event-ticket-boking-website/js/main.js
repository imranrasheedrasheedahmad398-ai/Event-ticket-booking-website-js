const body = document.body;
const themeBtn = document.getElementById('themeToggle');

function initTheme() {
  const saved = localStorage.getItem('theme') || 'dark';
  body.classList.toggle('light', saved === 'light');
  updateThemeIcon();
}

function toggleTheme() {
  body.classList.toggle('light');
  localStorage.setItem('theme', body.classList.contains('light') ? 'light' : 'dark');
  updateThemeIcon();
}

function updateThemeIcon() {
  if (themeBtn) themeBtn.textContent = body.classList.contains('light') ? '🌙' : '☀️';
}

if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
initTheme();

window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (nav) nav.style.boxShadow = window.scrollY > 20 ? '0 4px 30px rgba(0,0,0,0.3)' : 'none';
});

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const category = btn.dataset.filter;
    document.querySelectorAll('.event-card').forEach(card => {
      const cat = card.dataset.category || 'all';
      card.style.display = (category === 'all' || cat === category) ? 'block' : 'none';
    });
  });
});

const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase();
    document.querySelectorAll('.event-card').forEach(card => {
      const name = card.querySelector('.card-title')?.textContent.toLowerCase() || '';
      card.style.display = name.includes(q) ? 'block' : 'none';
    });
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.event-card, .stat-card, .img-card, .team-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPass').value;
    if (!email || !pass) { showToast('Please fill in all fields.', 'error'); return; }
    if (pass.length < 4) { showToast('Incorrect password.', 'error'); return; }
    const existingUser = JSON.parse(localStorage.getItem('tv_user') || '{}');
    const first = existingUser.first || 'Hina';
    const last = existingUser.last || 'Imran';
    const user = { first, last, email };
    localStorage.setItem('tv_user', JSON.stringify(user));
    if (document.getElementById('rememberMe')?.checked) {
      localStorage.setItem('tv_remember', email);
    }
    showToast('Welcome back! Redirecting...', 'success');
    setTimeout(() => window.location.href = '/pages/dashboard.html', 1500);
  });
  const remembered = localStorage.getItem('tv_remember');
  if (remembered) document.getElementById('loginEmail').value = remembered;
}

const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const first = document.getElementById('firstName').value.trim();
    const last = document.getElementById('lastName').value.trim();
    const email = document.getElementById('signEmail').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const pass = document.getElementById('signPass').value;
    const confirm = document.getElementById('signConfirm').value;
    if (!first || !last || !email || !pass) { showToast('Please fill all required fields.', 'error'); return; }
    if (pass.length < 8) { showToast('Password must be at least 8 characters.', 'error'); return; }
    if (pass !== confirm) { showToast('Passwords do not match!', 'error'); return; }
    if (!document.getElementById('agreeTerms').checked) { showToast('Please agree to the Terms of Service.', 'error'); return; }
    const user = { first, last, email, phone };
    localStorage.setItem('tv_user', JSON.stringify(user));
    showToast('Account created! Welcome aboard, ' + first + '!', 'success');
    setTimeout(() => window.location.href = '/pages/dashboard.html', 1500);
  });
}

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const firstName = document.getElementById('cFirstName')?.value.trim();
    const email = document.getElementById('cEmail')?.value.trim();
    const message = document.getElementById('cMessage')?.value.trim();
    if (!firstName || !email || !message) { showToast('Please fill all required fields.', 'error'); return; }
    const msgs = JSON.parse(localStorage.getItem('tv_messages') || '[]');
    msgs.push({ from: firstName, email, topic: document.getElementById('cTopic')?.value, message, time: new Date().toLocaleString() });
    localStorage.setItem('tv_messages', JSON.stringify(msgs));
    if (document.getElementById('copyMe')?.checked) {
      showToast('Message sent! A copy has been noted for ' + email, 'success');
    } else {
      showToast("Message sent! We'll get back to you soon.", 'success');
    }
    contactForm.reset();
  });
}

document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('click', () => {
    const answer = item.querySelector('.faq-a');
    const icon = item.querySelector('.faq-q span');
    const isOpen = answer.classList.contains('open');
    document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
    document.querySelectorAll('.faq-q span').forEach(s => s.textContent = '+');
    if (!isOpen) {
      answer.classList.add('open');
      if (icon) icon.textContent = '−';
    }
  });
});

function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = type === 'success' ? 'toast toast-success' : 'toast toast-error';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}