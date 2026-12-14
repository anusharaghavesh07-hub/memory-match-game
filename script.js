const symbols = ['🚀', '🎸', '🍕', '🐱', '⚡', '💎', '🌵', '🎯'];
const board = document.getElementById('game-board');

let deck = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createBoard() {
  board.innerHTML = '';
  deck = shuffle([...symbols, ...symbols]);

  deck.forEach((symbol) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card';
    card.dataset.symbol = symbol;
    card.textContent = symbol;
    card.addEventListener('click', () => handleFlip(card));
    board.appendChild(card);
  });
}

function handleFlip(card) {
  if (lockBoard || card === firstCard || card.classList.contains('matched')) {
    return;
  }
  card.classList.add('revealed');
  if (!firstCard) {
    firstCard = card;
  }
}

createBoard();