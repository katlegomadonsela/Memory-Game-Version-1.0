const container = document.querySelector('.container');
let cardDiv;
const memoryData = ['Kobe Bryant', 'Floyd Mayweather', 'Muhammad Ali', 'Allen Iverson', 'Stephen Curry', 'Shakur Stevenson', 'Jaron Ennis', 'Michael Jordan'];
const duplicateMemoryData = [...memoryData, ...memoryData];
let shuffledMemoryData;
let revealedCounter = 0;
let firstRevealedCard;
let secondRevealedCard;

function shuffleData(array) {
  for(let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], [array[i]]];
  }
  return array;
}


function chechIfCardsMatch(card1, card2) {
  if(card1.textContent === card2.textContent) {
    console.log("Match found!");
    setTimeout(() => {
      card1.style.visibility = 'hidden';
      card2.style.visibility = 'hidden';
    }, 1000)
    revealedCounter = 0;
  } else {
    console.log("Try again!");
    setTimeout(() => {
      card1.classList.remove('reveal');
      card2.classList.remove('reveal');
    }, 1000)
   
    revealedCounter = 0;
  }
}

function showCard(event) {
  if(revealedCounter > 2) return;
  if(event.target.classList.contains('reveal')) return;
  if(revealedCounter == 0) {
    revealedCounter++;
    firstRevealedCard = event.target;
    event.target.classList.add('reveal')
  } else {
    revealedCounter++;
    secondRevealedCard = event.target;
    console.log(`1 - ${firstRevealedCard.textContent}. 2 - ${secondRevealedCard.textContent}`);
    event.target.classList.add('reveal');
    chechIfCardsMatch(firstRevealedCard, secondRevealedCard);
  }  
}

shuffledMemoryData = shuffleData(duplicateMemoryData);

shuffledMemoryData.forEach((item) => {
  cardDiv = document.createElement('div');
  cardDiv.className = `card ${item}`;
  cardDiv.textContent = item;
  container.appendChild(cardDiv);
  cardDiv.addEventListener('click', (e) => showCard(e));
});


/*
  To Do:
    1. Add functionality for when you complete the game
    2. Add restart game button
  ;
*/ 