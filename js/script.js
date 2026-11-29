// The Mystic Medics — shared site behavior
document.addEventListener('DOMContentLoaded', () => {

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMain = document.querySelector('.nav-main');
  if (navToggle && navMain) {
    navToggle.addEventListener('click', () => {
      navMain.classList.toggle('open');
    });
  }

  // Mobile dropdown accordion (tap to expand on small screens)
  document.querySelectorAll('.has-dropdown > a').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 760) {
        e.preventDefault();
        link.parentElement.classList.toggle('open');
      }
    });
  });

  // Active nav link highlighting based on current file
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current) link.classList.add('active');
  });

  // Scroll reveal animation
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  // Header shadow on scroll
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.style.boxShadow = window.scrollY > 8 ? '0 4px 20px rgba(14,27,48,0.08)' : 'none';
    });
  }

  // Generic tab switcher (used on books / events pages: [data-tabs] / [data-tab])
  document.querySelectorAll('[data-tabs]').forEach(tabGroup => {
    const buttons = tabGroup.querySelectorAll('[data-tab]');
    const panels = tabGroup.querySelectorAll('[data-panel]');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        panels.forEach(p => p.style.display = 'none');
        btn.classList.add('active');
        const target = tabGroup.querySelector(`[data-panel="${btn.dataset.tab}"]`);
        if (target) target.style.display = '';
      });
    });
  });

  // Placeholder form submission (prototype only — wire to real backend later)
  document.querySelectorAll('form[data-proto-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = form.querySelector('.form-success');
      if (note) {
        note.style.display = 'block';
        form.reset();
      } else {
        alert('Prototype form — connect this to your backend/email service when ready.');
      }
    });
  });

  // Simple workbook chapter expand (healing-demystified.html demo)
  document.querySelectorAll('.chapter-row[data-expandable]').forEach(row => {
    row.addEventListener('click', () => {
      row.classList.toggle('open');
    });
  });
});
