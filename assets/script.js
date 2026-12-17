const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.menu');

window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('solid', window.scrollY > 30);
});

if (navToggle && menu) {
  navToggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    });
  });
}

document.querySelectorAll('[data-rfq-form]').forEach((form) => {
  const status = document.createElement('p');
  status.className = 'form-status';
  status.setAttribute('role', 'status');
  form.appendChild(status);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const body = [
      `Name: ${data.get('name') || ''}`,
      `Email: ${data.get('email') || ''}`,
      `Market: ${data.get('market') || ''}`,
      `Product: ${data.get('product') || ''}`,
      '',
      data.get('message') || ''
    ].join('\n');
    const subject = 'RFQ from BaoHong website';
    const mailto = `mailto:bhwy888888@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const whatsapp = `https://wa.me/8613788862482?text=${encodeURIComponent(`${subject}\n${body}`)}`;
    status.innerHTML = `Your RFQ is ready. If your email app does not open, <a href="${whatsapp}" target="_blank" rel="noopener">send it by WhatsApp</a> or email <a href="mailto:bhwy888888@gmail.com">bhwy888888@gmail.com</a>.`;
    window.location.href = mailto;
  });
});
