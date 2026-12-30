// ZUGFeRD-Konvertierung — kleine Interaktionen ohne externe Abhängigkeiten

// Mobile Navigation
const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');

navToggle.addEventListener('click', () => {
  const open = header.classList.toggle('nav-open');
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
});

// Menü schließen nach Klick auf einen Navigation-Link
document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    header.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// FAQ: nur eine Frage offen (Akkordeon-Verhalten)
const faqItems = document.querySelectorAll('.faq-list details');
faqItems.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      faqItems.forEach((other) => {
        if (other !== item) other.open = false;
      });
    }
  });
});

// Kontaktformular: Absenden per AJAX (fetch), damit auch im kostenlosen
// Formspree-Tarif auf die eigene Dankeseite geleitet wird. Das _next-Feld
// von Formspree ist ein Paid-Feature und wird im Free-Plan ignoriert.
// Ohne JavaScript funktioniert das Formular klassisch (Poster an
// Formspree, dort erscheint deren Danke-Seite).
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  const statusEl = document.createElement('p');
  statusEl.className = 'form-status';
  statusEl.setAttribute('role', 'status');
  contactForm.appendChild(statusEl);

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button = contactForm.querySelector('button[type="submit"]');
    const originalLabel = button.textContent;
    button.disabled = true;
    button.textContent = 'Wird gesendet…';
    statusEl.textContent = '';
    statusEl.className = 'form-status';

    try {
      const res = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' }
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      location.href = 'danke.html';
    } catch (err) {
      button.disabled = false;
      button.textContent = originalLabel;
      statusEl.className = 'form-status form-status-error';
      statusEl.innerHTML =
        'Senden fehlgeschlagen. Bitte versuchen Sie es erneut oder schreiben Sie direkt: ' +
        '<a href="mailto:christian.stallwanger@gmail.com">christian.stallwanger@gmail.com</a>';
    }
  });
}