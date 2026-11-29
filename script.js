// Footer year
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// Home page: glow follows the mouse
const hero = document.getElementById('hero'), glow = document.getElementById('glow');
if (hero && glow) {
  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    glow.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    glow.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
}

// Contact page: form opens the visitor's email app. Change the email below.
const MY_EMAIL = 'yourname@example.com';
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const f = new FormData(this);
    const subject = encodeURIComponent('Project inquiry from ' + f.get('name'));
    const body = encodeURIComponent(f.get('message') + '\n\nReply to: ' + f.get('email'));
    window.location.href = 'mailto:' + MY_EMAIL + '?subject=' + subject + '&body=' + body;
  });
}
