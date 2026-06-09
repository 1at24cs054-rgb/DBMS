/**
 * Displays a custom toast notification in the top-right corner.
 * @param {string} message - The message text to display.
 * @param {string} type - The toast type: 'success' (default) or 'error'.
 */
function showToast(message, type = 'success') {
  // 1. Create or select toast container
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  // 2. Create the toast element
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  // Pick suitable visual emoji based on type
  const iconEmoji = type === 'success' ? '✨' : '⚠️';

  toast.innerHTML = `
    <div class="toast-content">
      <span class="toast-icon">${iconEmoji}</span>
      <span>${message}</span>
    </div>
    <button class="toast-close" aria-label="Close message">&times;</button>
  `;

  // 3. Append to container
  container.appendChild(toast);

  // 4. Click to close handler
  const closeBtn = toast.querySelector('.toast-close');
  closeBtn.addEventListener('click', () => {
    removeToast(toast);
  });

  // 5. Autoremove after 4 seconds
  setTimeout(() => {
    removeToast(toast);
  }, 4000);
}

/**
 * Handles sliding out and deleting a toast node.
 * @param {HTMLElement} toastNode 
 */
function removeToast(toastNode) {
  if (!toastNode || !toastNode.parentNode) return;
  
  // Add animation class to slide away
  toastNode.classList.add('toast-leave');
  
  // Wait for the transition to finish before removing from DOM
  toastNode.addEventListener('transitionend', () => {
    toastNode.remove();
  });
  
  // Safety timeout in case transitionend does not fire
  setTimeout(() => {
    toastNode.remove();
  }, 350);
}

// Make it globally accessible (for modules/scripts)
window.showToast = showToast;
