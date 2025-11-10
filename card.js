// 8 unique card face images (each pair appears twice = 16 cards/grid 4x4)
const images = [
  'assets/apple.jpg', 'assets/orange.avif', 'assets/grapes.jpg', 'assets/banana.jpg',
  'assets/pomogranate.webp', 'assets/strawberry.webp', 'assets/pineapple.jpg', 'assets/amla.webp'
];
// The backside image
const backside = 'assets/backside.jpg';

let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let lockBoard = false;

const gameBoard = document.getElementById('game-board');
const restartBtn = document.getElementById('restart-btn');
const messageDiv = document.getElementById('message');

// Shuffle helper
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function initGame() {
  gameBoard.innerHTML = '';
  messageDiv.classList.add('hidden');
  matchedPairs = 0;
  flippedCards = [];
  lockBoard = false;

  // Generate 16 cards: 8 pairs, shuffled
  const allImages = shuffle([...images, ...images]);

  cards = allImages.map((image, idx) => {
    const cardWrapper = document.createElement('div');
    cardWrapper.className = 'card';
    cardWrapper.dataset.index = idx;

    const cardInner = document.createElement('div');
    cardInner.className = 'card-inner';

    // Card front
    const cardFront = document.createElement('div');
    cardFront.className = 'card-front';
    cardFront.innerHTML = `<img src="${image}" class="w-full h-full object-cover" alt="card face" />`;

    // Card back
    const cardBack = document.createElement('div');
    cardBack.className = 'card-back';
    cardBack.innerHTML = `<img src="${backside}" class="w-full h-full object-cover" alt="backside" />`;

    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);
    cardWrapper.appendChild(cardInner);

    cardWrapper.addEventListener('click', () => handleCardClick(cardWrapper));
    return cardWrapper;
  });

  cards.forEach(card => gameBoard.appendChild(card));
}

function handleCardClick(cardWrapper) {
  if (lockBoard) return;
  if (flippedCards.includes(cardWrapper) || cardWrapper.classList.contains('matched')) return;

  cardWrapper.classList.add('card-flip');
  flippedCards.push(cardWrapper);

  if (flippedCards.length === 2) {
    lockBoard = true;
    setTimeout(() => {
      checkMatch();
      lockBoard = false;
    }, 800);
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;
  const img1 = card1.querySelector('.card-front img').src;
  const img2 = card2.querySelector('.card-front img').src;

  if (img1 === img2) {
    card1.classList.add('matched');
    card2.classList.add('matched');
    matchedPairs += 1;
    if (matchedPairs === images.length) {
      messageDiv.textContent = "Congratulations! 🎉 You found all pairs.";
      messageDiv.classList.remove('hidden');
    }
  } else {
    card1.classList.remove('card-flip');
    card2.classList.remove('card-flip');
  }
  flippedCards = [];
}

restartBtn.addEventListener('click', initGame);
window.onload = initGame;
