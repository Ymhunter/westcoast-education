import { register } from '../services/authService.js';
import { handleFormSubmit, getRedirectUrl } from '../utils/form.js';

handleFormSubmit(document.querySelector('#register-form'), (data) => {
  register(data);
  location.href = getRedirectUrl();
});