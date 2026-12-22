import { login } from '../services/authService.js';
import { handleFormSubmit, getRedirectUrl } from '../utils/form.js';

document.querySelector('#register-link').href = `register.html${location.search}`;

handleFormSubmit(document.querySelector('#login-form'), (data) => {
  login(data);
  location.href = getRedirectUrl();
});