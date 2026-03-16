
const rockBtn = document.querySelector('#rock');
const paperBtn = document.querySelector('#paper');
const scissorsBtn = document.querySelector('#scissors');
const resultsDiv = document.querySelector('#results');

function getComputerChoice() {
    let choice = ['rock', 'paper', 'scissors'];
    return choice [Math.floor(Math.random() * choice.length)];
}

let computerScore = 0;
let humanScore = 0;
 
function playRound(humanChoice, computerChoice){
    let message = "";

if (humanChoice === computerChoice){
    message = (`It's a tie! Both chose ${humanChoice}`);
} else if (
    (humanChoice === 'rock' && computerChoice === 'scissors') ||
    (humanChoice === 'paper' && computerChoice === 'rock') ||
    (humanChoice === 'scissors' && computerChoice === 'paper')
    ){
        humanScore++;
        message = (`You win! ${humanChoice} beats ${computerChoice}`);
    } else {
        computerScore++;
        message = (`You lose! ${computerChoice} beats ${humanChoice}`);
    }

    resultsDiv.textContent = `${message} | Score: Human ${humanScore}, Computer ${computerScore}`;

    if (humanScore === 5) {
        resultsDiv.textContent = "Game Over: YOU WON THE GAME!";
        disableButtons();
    } else if (computerScore === 5) {
        resultsDiv.textContent = "Game Over: THE COMPUTER WON!";
        disableButtons();
    }
}

rockBtn.addEventListener('click', () => {
    playRound('rock', getComputerChoice());
});

paperBtn.addEventListener('click', () => {
    playRound('paper', getComputerChoice());
});

scissorsBtn.addEventListener('click', () => {
    playRound('scissors', getComputerChoice());
});

function disableButtons() {
    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorsBtn.disabled = true;
}
