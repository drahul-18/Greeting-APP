/**
 * Greeting App - Main Application Logic
 * Features: Name input, Greet button, 3 background animations (spark shower, light ripple, star pop)
 */

const ANIMATION_DURATION = 2000; // 2 seconds for each animation
let clearAnimationTimeout = null;

const animations = {
  sparkShower: runSparkShower,
  lightRipple: runLightRipple,
  starPop: runStarPop,
};

const animationKeys = Object.keys(animations);

function getRandomAnimation() {
  const index = Math.floor(Math.random() * animationKeys.length);
  return animationKeys[index];
}

function clearAnimations() {
  if (clearAnimationTimeout) {
    clearTimeout(clearAnimationTimeout);
    clearAnimationTimeout = null;
  }
  const container = document.getElementById('animation-container');
  container.innerHTML = '';
}

function scheduleClear(delay) {
  if (clearAnimationTimeout) clearTimeout(clearAnimationTimeout);
  clearAnimationTimeout = setTimeout(() => {
    clearAnimations();
    clearAnimationTimeout = null;
  }, delay);
}

function runSparkShower() {
  clearAnimations();
  const container = document.getElementById('animation-container');

  const sparkCount = 40;
  for (let i = 0; i < sparkCount; i++) {
    const spark = document.createElement('div');
    spark.className = 'spark';
    spark.style.left = `${Math.random() * 100}%`;
    spark.style.animationDuration = `${1.5 + Math.random() * 1}s`;
    spark.style.animationDelay = `${Math.random() * 0.5}s`;
    container.appendChild(spark);
  }

  scheduleClear(ANIMATION_DURATION);
}

function runLightRipple() {
  clearAnimations();
  const container = document.getElementById('animation-container');
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  const rippleCount = 3;
  for (let i = 0; i < rippleCount; i++) {
    const ripple = document.createElement('div');
    ripple.className = 'ripple-circle';
    ripple.style.left = `${centerX}px`;
    ripple.style.top = `${centerY}px`;
    ripple.style.animationDuration = `${ANIMATION_DURATION}ms`;
    ripple.style.animationDelay = `${i * 300}ms`;
    container.appendChild(ripple);
  }

  scheduleClear(ANIMATION_DURATION + 1000);
}

function runStarPop() {
  clearAnimations();
  const container = document.getElementById('animation-container');
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  const starCount = 12;
  const radius = 150;
  for (let i = 0; i < starCount; i++) {
    const angle = (i / starCount) * Math.PI * 2 + Math.random() * 0.5;
    const x = centerX + Math.cos(angle) * radius * (0.5 + Math.random());
    const y = centerY + Math.sin(angle) * radius * (0.5 + Math.random());

    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = `${x}px`;
    star.style.top = `${y}px`;
    star.style.animationDuration = `${ANIMATION_DURATION}ms`;
    star.style.animationDelay = `${Math.random() * 200}ms`;
    container.appendChild(star);
  }

  scheduleClear(ANIMATION_DURATION + 500);
}

function showGreeting(name) {
  const messageEl = document.getElementById('greeting-message');
  const greeting = name && name.trim() ? `Hello, ${name.trim()}!` : 'Hello!';
  messageEl.textContent = greeting;
  messageEl.classList.add('visible');
}

function handleGreetClick() {
  const input = document.getElementById('name-input');
  const name = input.value;

  showGreeting(name);

  const randomAnimation = getRandomAnimation();
  animations[randomAnimation]();
}

function init() {
  const greetBtn = document.getElementById('greet-btn');
  greetBtn.addEventListener('click', handleGreetClick);

  document.getElementById('name-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      handleGreetClick();
    }
  });
}
document.addEventListener('DOMContentLoaded', init);

