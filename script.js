const gameBoard = document.getElementById("gameBoard");
const restartBtn = document.getElementById("restartBtn");

let cards = ["🍎", "🍎", "🍌", "🍌", "🍇", "🍇", "🍉", "🍉"];
let firstCard, secondCard;
let lockBoard = false;
let matches = 0;

// Shuffle cards
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// Create board
function createBoard() {
  gameBoard.innerHTML = "";
  shuffle(cards).forEach(symbol => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.symbol = symbol;
    card.innerText = "?"; // hidden
    card.addEventListener("click", flipCard);
    gameBoard.appendChild(card);
  });
}

function flipCard() {
  if (lockBoard || this === firstCard) return;

  this.classList.add("flipped");
  this.innerText = this.dataset.symbol;

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  checkMatch();
}

function checkMatch() {
  lockBoard = true;

  if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
    matches++;
    resetTurn();
    if (matches === cards.length / 2) {
      setTimeout(() => alert("🎉 You won the game!"), 500);
    }
  } else {
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      firstCard.innerText = "?";
      secondCard.innerText = "?";
      resetTurn();
    }, 1000);
  }
}

function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

restartBtn.addEventListener("click", () => {
  matches = 0;
  createBoard();
});

createBoard();

