// Simple client-side validation + fetch login
const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const formMessage = document.getElementById('formMessage');
const submitBtn = document.getElementById('submitBtn');
const togglePassword = document.getElementById('togglePassword');

togglePassword.addEventListener('click', () => {
  const t = passwordInput.type === 'password' ? 'text' : 'password';
  passwordInput.type = t;
  togglePassword.textContent = t === 'password' ? 'Show' : 'Hide';
  togglePassword.setAttribute('aria-pressed', t === 'text');
});

function validate() {
  let ok = true;
  emailError.textContent = '';
  passwordError.textContent = '';
  formMessage.textContent = '';

  if (!emailInput.value) {
    emailError.textContent = 'Email is required';
    ok = false;
  } else if (!/\S+@\S+\.\S+/.test(emailInput.value)) {
    emailError.textContent = 'Enter a valid email';
    ok = false;
  }

  if (!passwordInput.value) {
    passwordError.textContent = 'Password is required';
    ok = false;
  } else if (passwordInput.value.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters';
    ok = false;
  }
  return ok;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!validate()) return;

  submitBtn.disabled = true;
  submitBtn.textContent = 'Signing in...';

  try {
    const res = await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: emailInput.value.trim(),
        password: passwordInput.value
      }),
      credentials: 'include' // if using cookies
    });

    const data = await res.json();

    if (!res.ok) {
      formMessage.textContent = data?.message || 'Login failed';
      formMessage.style.color = 'var(--danger)';
      submitBtn.disabled = false;
      submitBtn.textContent = 'Sign in';
      return;
    }

    // Example: backend returns { token, user }
    const remember = document.getElementById('remember').checked;
    if (data.token) {
      // store token in appropriate storage (read security notes in README)
      if (remember) localStorage.setItem('token', data.token);
      else sessionStorage.setItem('token', data.token);
    }

    formMessage.style.color = 'green';
    formMessage.textContent = 'Signed in successfully. Redirecting...';

    // redirect after success
    setTimeout(() => window.location.href = '/dashboard.html', 700);
  } catch (err) {
    console.error(err);
    formMessage.style.color = 'var(--danger)';
    formMessage.textContent = 'Network or server error';
    submitBtn.disabled = false;
    submitBtn.textContent = 'Sign in';
  }
});