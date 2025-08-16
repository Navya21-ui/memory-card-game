const gameBoard = document.getElementById("gameBoard");
const restartBtn = document.getElementById("restartBtn");
let cards = ["assets/banana.jpg",
             "assets/banana.jpg", 
              "assets/pear.jpg",
            "assets/pear.jpg",
            "assets/pomegranate.jpg",
          "assets/pomegranate.jpg", 
          "assets/orange.jpg",
        "assets/orange.jpg",
      "assets/strawberry.jpg",
    "assets/strawberry.jpg",
      "assets/cherry.jpg","assets/cherry.jpg"];
let firstCard, secondCard;
let lockBoard = false;
let matches = 0;


function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
  gameBoard.innerHTML = "";
  shuffle(cards).forEach(src => {
    const card = document.createElement("div");
    card.classList.add("card");

    const inner = document.createElement("div");
    inner.classList.add("card-inner");

    const front = document.createElement("div");
    front.classList.add("card-front");
    front.innerText = "?";

    const back = document.createElement("div");
    back.classList.add("card-back");

    const img = document.createElement("img");
    img.src = src;
    img.style.width = "80px";
    img.style.height = "80px";
    back.appendChild(img);

    inner.appendChild(front);
    inner.appendChild(back);
    card.appendChild(inner);

    card.addEventListener("click", flipCard);
    gameBoard.appendChild(card);
  });
}


function flipCard() {
  if (lockBoard || this === firstCard) return;

  this.classList.add("flipped");

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  checkMatch();
}



function checkMatch() {
  lockBoard = true;

  const firstImg = firstCard.querySelector("img").src;
  const secondImg = secondCard.querySelector("img").src;

  if (firstImg === secondImg) {
    matches++;
    resetTurn();
    if (matches === cards.length / 2) {
      setTimeout(() => alert("🎉 You won the game!"), 500);
    }
  } else {
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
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

