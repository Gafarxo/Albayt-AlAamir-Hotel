const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

if (menuButton && nav) {
  const closeMenu = () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeMenu();
      menuButton.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const enquiryForm = document.getElementById('enquiry-form');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!enquiryForm.reportValidity()) return;

    const values = new FormData(enquiryForm);
    const name = String(values.get('name') || '').trim();
    const email = String(values.get('email') || '').trim();
    const room = String(values.get('room') || 'General enquiry');
    const message = String(values.get('message') || '').trim();
    if (!name || !email || !message) return;

    const subject = encodeURIComponent('Albayt Al-Aamir enquiry — ' + room);
    const body = encodeURIComponent(
      'Hello Albayt Al-Aamir,\n\n' +
      message + '\n\n' +
      'Room preference: ' + room + '\n' +
      'Name: ' + name + '\n' +
      'Email: ' + email
    );
    const mailto = 'mailto:info@albaytalaamir.com?subject=' + subject + '&body=' + body;
    document.getElementById('form-message').textContent = 'Your email app should open with a prepared message. No enquiry has been sent yet.';
    window.location.href = mailto;
  });
}
