function getComputerChoice() {
    let choice = ['rock', 'paper', 'scissors'];
    return choice [Math.floor(Math.random()* choice.length)];
}

function getHumanChoice(){
    let choice = prompt("Please enter any of rock, paper, or scissors").toLowerCase();
    while (choice !== 'rock' && choice !== 'paper' && choice !== 'scissors') {
        choice = prompt('Invalid input! please, type rock, paper, or scissors').toLowerCase();
    }
    return choice;
}

let computerScore = 0;
let humanScore = 0;
 
function playRound(humanChoice, computerChoice){
humanChoice = humanChoice.toLowerCase();

if (humanChoice === computerChoice){
    console.log(`It's a tie! Both chose ${humanChoice}`);
} else if (
    (humanChoice === 'rock' && computerChoice === 'scissors') ||
    (humanChoice === 'paper' && computerChoice === 'rock') ||
    (humanChoice === 'scissors' && computerChoice === 'paper')
    ){
        humanScore++;
        console.log(`You won! ${humanChoice} beats ${computerChoice}`);
    } else {
        computerScore++;
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
    }
}

function playGame(){
    //Round 1
    console.log("Round 1:");
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    //Round 2
    console.log("Round 2:");
    const humanSelection2 = getHumanChoice();
    const computerSelection2 = getComputerChoice();
    playRound(humanSelection2, computerSelection2);

    //Round 3
    console.log("Round 3:");
    const humanSelection3 = getHumanChoice();
    const computerSelection3 = getComputerChoice();
    playRound(humanSelection3, computerSelection3);

    //Round 4
    console.log("Round 4:");
    const humanSelection4 = getHumanChoice();
    const computerSelection4 = getComputerChoice();
    playRound(humanSelection4, computerSelection4);

    //Round 5
    console.log("Round 5:")
    const humanSelection5 = getHumanChoice();
    const computerSelection5 = getComputerChoice();
    playRound(humanSelection5, computerSelection5);

    console.log("Final Human Score: " + humanScore);
    console.log("Final Computer Score: " + computerScore);

    if (humanScore > computerScore) {console.log("Congratulations! You won the game.");
    } else if (humanScore < computerScore) {console.log("Game Over! You lose, better luck next time.");
    } else {console.log("Game tied! Well played both");
    }
}

playGame();
    
