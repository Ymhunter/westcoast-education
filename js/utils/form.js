export const handleFormSubmit = (form, onSubmit) => {
  const message = form.querySelector('.form-message');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    message.classList.remove('is-success');

    try {
      const successMessage = onSubmit(Object.fromEntries(new FormData(form)));
      message.textContent = successMessage ?? '';
      message.classList.toggle('is-success', Boolean(successMessage));
    } catch (error) {
      message.textContent = error.message;
    }
  });
};

export const getRedirectUrl = () => new URLSearchParams(location.search).get('redirect') ?? 'index.html';