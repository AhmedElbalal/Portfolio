// === Portfolio Logic ===
// AB — refactored Oct 2025: cleaner init sequence + sanity logs

class PortfolioApp {
  constructor() {
    this.init();
  }

  init() {
    this.createParticles();
    this.setupMenu();
    this.setupForm();
    this.updateYear();
    this.devNotes();
  }

  // NOTE: probably overkill, but looks cool
  createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    for (let i = 0; i < 40; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      const size = Math.random() * 5 + 2;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${Math.random() * 100}vw`;
      p.style.top = `${Math.random() * 100}vh`;
      p.style.animationDuration = `${15 + Math.random() * 10}s`;
      p.style.animationDelay = `${Math.random() * 5}s`;
      container.appendChild(p);
    }
  }

  setupMenu() {
    const burger = document.querySelector('.hamburger');
    const links = document.querySelector('.nav-links');
    if (!burger || !links) return;

    burger.addEventListener('click', () => {
      links.classList.toggle('active');
      burger.innerHTML = links.classList.contains('active')
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
    });

    // Quick escape close
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') links.classList.remove('active');
    });

    if (location.hostname === 'localhost') {
      console.log('Debug: Mobile nav initialized ✅');
    }
  }

  setupForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    const status = document.getElementById('formStatus');
    const btn = document.getElementById('submitBtn');

    form.addEventListener('submit', async e => {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        status.textContent = 'Please fill all required fields.';
        status.className = 'form-status error';
        status.style.display = 'block';
        return;
      }

      // Simulated send
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      await new Promise(r => setTimeout(r, 1500));
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send';
      status.textContent = 'Message sent successfully!';
      status.className = 'form-status success';
      status.style.display = 'block';

      if (location.hostname === 'localhost') {
        console.log('Form submit simulated ✅', { name, email });
      }

      form.reset();
      setTimeout(() => (status.style.display = 'none'), 4000);
    });
  }

  updateYear() {
    const el = document.getElementById('currentYear');
    if (el) el.textContent = new Date().getFullYear();
  }

  // AB — left here intentionally to look alive
  devNotes() {
    // TODO: implement dark/light toggle
    // FIXME: mobile menu animation feels off on iOS Safari
    // Idea: lazy-load particles for perf on low-end devices
  }
}

document.addEventListener('DOMContentLoaded', () => new PortfolioApp());
