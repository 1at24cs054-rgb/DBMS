document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // PASSWORD SHOW/HIDE TOGGLE
  // ==========================================================================
  const toggleButtons = document.querySelectorAll('.password-toggle-btn');
  
  toggleButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault(); // Prevent form submission
      
      const targetId = button.getAttribute('data-target');
      const passwordInput = document.getElementById(targetId);
      
      if (passwordInput) {
        if (passwordInput.type === 'password') {
          passwordInput.type = 'text';
          button.innerHTML = '🙈'; // Closed eye emoji
          button.setAttribute('aria-label', 'Hide Password');
        } else {
          passwordInput.type = 'password';
          button.innerHTML = '👁️'; // Open eye emoji
          button.setAttribute('aria-label', 'Show Password');
        }
      }
    });
  });

  // Helper function to animate form card on error (shake effect)
  function shakeCard() {
    const card = document.querySelector('.card-container');
    if (card) {
      card.classList.add('shake-animation');
      card.addEventListener('animationend', () => {
        card.classList.remove('shake-animation');
      }, { once: true });
    }
  }

  // ==========================================================================
  // SIGNUP FORM SUBMISSION
  // ==========================================================================
  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const confirmPassword = document.getElementById('confirmPassword').value;

      // Client-side validations
      if (!name || !email || !password || !confirmPassword) {
        showToast('Please fill out all fields', 'error');
        shakeCard();
        return;
      }

      if (password.length < 6) {
        showToast('Password must be at least 6 characters', 'error');
        shakeCard();
        return;
      }

      if (password !== confirmPassword) {
        showToast('Passwords do not match', 'error');
        shakeCard();
        return;
      }

      const submitBtn = signupForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      
      try {
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Creating Account...';

        const response = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (data.success) {
          showToast(data.message, 'success');
          // Wait briefly to allow user to read the toast, then redirect
          setTimeout(() => {
            window.location.href = 'dashboard.html';
          }, 1500);
        } else {
          showToast(data.message || 'Signup failed', 'error');
          shakeCard();
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        }

      } catch (error) {
        console.error('Signup connection error:', error);
        showToast('Unable to connect to the server. Please check if backend is running.', 'error');
        shakeCard();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    });
  }

  // ==========================================================================
  // LOGIN FORM SUBMISSION
  // ==========================================================================
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;

      // Client-side validations
      if (!email || !password) {
        showToast('Please fill in both fields', 'error');
        shakeCard();
        return;
      }

      const submitBtn = loginForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;

      try {
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Signing In...';

        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (data.success) {
          showToast(data.message, 'success');
          // Redirect to protected dashboard page
          setTimeout(() => {
            window.location.href = 'dashboard.html';
          }, 1500);
        } else {
          showToast(data.message || 'Invalid credentials', 'error');
          shakeCard();
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        }

      } catch (error) {
        console.error('Login connection error:', error);
        showToast('Unable to connect to the server. Is backend running?', 'error');
        shakeCard();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    });
  }

  // ==========================================================================
  // FORGOT PASSWORD / RESET PASSWORD FORM SUBMISSION
  // ==========================================================================
  const forgotForm = document.getElementById('forgot-form');
  if (forgotForm) {
    forgotForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const email = document.getElementById('email').value.trim();
      const newPassword = document.getElementById('newPassword').value;
      const confirmPassword = document.getElementById('confirmPassword').value;

      // Client-side validations
      if (!email || !newPassword || !confirmPassword) {
        showToast('Please fill in all fields', 'error');
        shakeCard();
        return;
      }

      if (newPassword.length < 6) {
        showToast('Password must be at least 6 characters long', 'error');
        shakeCard();
        return;
      }

      if (newPassword !== confirmPassword) {
        showToast('Passwords do not match', 'error');
        shakeCard();
        return;
      }

      const submitBtn = forgotForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;

      try {
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Resetting Password...';

        const response = await fetch('/api/auth/forgot-password', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email, newPassword })
        });

        const data = await response.json();

        if (data.success) {
          showToast(data.message, 'success');
          // Redirect to login page so they can sign in with new credentials
          setTimeout(() => {
            window.location.href = 'index.html';
          }, 2000);
        } else {
          showToast(data.message || 'Reset failed', 'error');
          shakeCard();
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        }

      } catch (error) {
        console.error('Password reset connection error:', error);
        showToast('Unable to connect to the server. Is backend running?', 'error');
        shakeCard();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    });
  }
});
