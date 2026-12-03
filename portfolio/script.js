const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.navmenu');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
  });
}

// Highlight the link for the current page
const currentPage = location.pathname.split('/').pop() || 'index.html';

document.querySelectorAll('.navmenu a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});