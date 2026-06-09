document.addEventListener('DOMContentLoaded', async () => {
  const userNameEl = document.getElementById('user-display-name');
  const userEmailEl = document.getElementById('user-display-email');
  const avatarEl = document.getElementById('user-avatar');
  const welcomeMsgEl = document.getElementById('welcome-message');
  const logoutBtn = document.getElementById('logout-btn');

  // ==========================================================================
  // FETCH USER PROFILE DATA ON LOAD (SECURED CHECK)
  // ==========================================================================
  async function fetchUserProfile() {
    try {
      const response = await fetch('/api/auth/me', {
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        }
      });

      const data = await response.json();

      if (data.success && data.user) {
        const user = data.user;
        
        // 1. Populate details
        userNameEl.textContent = user.name;
        userEmailEl.textContent = user.email;
        welcomeMsgEl.textContent = `Welcome back, ${user.name}!`;
        
        // 2. Set initials for avatar
        if (user.name) {
          const initials = user.name.split(' ')
            .map(n => n[0])
            .slice(0, 2)
            .join('')
            .toUpperCase();
          avatarEl.textContent = initials || '?';
        }
        
      } else {
        // Not authorized - redirect back to login page
        showToast('Access denied. Please login first.', 'error');
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 1200);
      }
    } catch (error) {
      console.error('Profile fetch error:', error);
      showToast('Error validating session. Redirecting...', 'error');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1500);
    }
  }

  // ==========================================================================
  // LOGOUT EVENT HANDLER
  // ==========================================================================
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      try {
        const response = await fetch('/api/auth/logout', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          }
        });

        const data = await response.json();

        if (data.success) {
          showToast('Logged out successfully!', 'success');
          // Wait briefly, then redirect to login page
          setTimeout(() => {
            window.location.href = 'index.html';
          }, 1200);
        } else {
          showToast('Logout failed on server.', 'error');
        }
      } catch (error) {
        console.error('Logout request error:', error);
        showToast('Network error logging out.', 'error');
      }
    });
  }

  // Run validation checks on load
  await fetchUserProfile();
});
