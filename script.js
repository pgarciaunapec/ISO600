const messages = [
  'Hello World',
  'Hola Mundo',
  'Bonjour le Monde',
  'Hallo Welt',
  'こんにちは世界'
];

let currentIndex = 0;

const greeting = document.getElementById('greeting');
const btn = document.getElementById('changeBtn');

btn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % messages.length;
  greeting.textContent = messages[currentIndex];
});
