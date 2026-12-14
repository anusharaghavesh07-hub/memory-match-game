const symbols = ['🚀', '🎸', '🍕', '🐱', '⚡', '💎', '🌵', '🎯'];
const board = document.getElementById('game-board');
const movesEl = document.getElementById('moves');
const statusEl = document.getElementById('status');
const restartBtn = document.getElementById('restart-btn');

let deck = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;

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
    return;
  }

  secondCard = card;
  moves += 1;
  movesEl.textContent = moves;
  checkMatch();
}

function checkMatch() {
  const isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;

  if (isMatch) {
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    resetTurn();
    checkWin();
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove('revealed');
      secondCard.classList.remove('revealed');
      resetTurn();
    }, 800);
  }
}

function checkWin() {
  const matchedCount = document.querySelectorAll('.card.matched').length;
  if (matchedCount === deck.length) {
    statusEl.textContent = `You cleared the board in ${moves} moves.`;
  }
}

function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

function restartGame() {
  moves = 0;
  movesEl.textContent = '0';
  statusEl.textContent = '';
  resetTurn();
  createBoard();
}

restartBtn.addEventListener('click', restartGame);
createBoard();