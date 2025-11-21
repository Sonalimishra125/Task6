document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  const errName = document.getElementById('error-name');
  const errEmail = document.getElementById('error-email');
  const errMessage = document.getElementById('error-message');
  const successEl = document.getElementById('form-success');

  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function clearErrors() {
    [errName, errEmail, errMessage].forEach(e => e.textContent = '');
    [nameInput, emailInput, messageInput].forEach(i => i.classList.remove('invalid'));
    successEl.textContent = '';
  }

  function validate() {
    clearErrors();
    let valid = true;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!name) {
      errName.textContent = 'Name is required';
      nameInput.classList.add('invalid');
      valid = false;
    } else if (name.length < 2) {
      errName.textContent = 'Name should be at least 2 characters';
      nameInput.classList.add('invalid');
      valid = false;
    }

    if (!email) {
      errEmail.textContent = 'Email is required';
      emailInput.classList.add('invalid');
      valid = false;
    } else if (!emailRegex.test(email)) {
      errEmail.textContent = 'Enter a valid email address';
      emailInput.classList.add('invalid');
      valid = false;
    }

    if (!message) {
      errMessage.textContent = 'Message cannot be empty';
      messageInput.classList.add('invalid');
      valid = false;
    } else if (message.length < 10) {
      errMessage.textContent = 'Message must be at least 10 characters';
      messageInput.classList.add('invalid');
      valid = false;
    }

    return { valid, name, email, message };
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault(); 
    const result = validate();

    if (!result.valid) {
      successEl.textContent = '';
      return;
    }

    successEl.textContent = 'Thanks! Your message was validated and would be sent.';
    form.reset();


    setTimeout(() => { successEl.textContent = ''; }, 6000);
  });

  [nameInput, emailInput, messageInput].forEach(input => {
    input.addEventListener('blur', () => {
      validate();
    });
  });
});
