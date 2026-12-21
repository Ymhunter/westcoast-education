import { getCurrentUser, logout } from '../services/authService.js';

const markCurrentPage = () => {
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-list a').forEach((link) => {
    if (link.getAttribute('href') === currentPage) link.setAttribute('aria-current', 'page');
  });
};

const renderAuthLink = (user) => {
  if (!user) return;

  const authLink = document.querySelector('#auth-link');
  authLink.textContent = `Logga ut (${user.name})`;
  authLink.href = 'index.html';
  authLink.addEventListener('click', logout);
};

const renderAdminLink = (user) => {
  document.querySelector('#admin-link').hidden = user?.role !== 'admin';
};

const user = getCurrentUser();
markCurrentPage();
renderAuthLink(user);
renderAdminLink(user);