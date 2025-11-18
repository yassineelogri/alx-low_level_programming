const avatar = document.getElementById('avatar');
const captionText = document.getElementById('caption-text');
const buttons = Array.from(document.querySelectorAll('.phrase'));

const animationClasses = ['animate-hello', 'animate-thank-you', 'animate-yes', 'animate-custom'];

const descriptions = {
  hello: 'Hello! 👋',
  'thank-you': 'Thank you 🙏',
  yes: 'Yes 👍',
  custom: "You are amazing! 🌟",
};

function clearAnimations() {
  animationClasses.forEach((cls) => avatar.classList.remove(cls));
}

function triggerAnimation(animation) {
  clearAnimations();
  window.requestAnimationFrame(() => {
    avatar.classList.add(`animate-${animation}`);
  });
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const animation = button.dataset.animation;
    const message = button.dataset.message || descriptions[animation];
    captionText.textContent = message || 'Tap a phrase to start!';
    triggerAnimation(animation);
  });
});

// Start with the hello animation when the page is idle for a playful feel.
setTimeout(() => {
  const first = buttons[0];
  if (first) {
    first.click();
  }
}, 800);
