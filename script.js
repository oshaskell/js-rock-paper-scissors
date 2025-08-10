// Generate random number between 0 and 1
//     IF number is between 0.1 and 0.3, choose rock
//     IF number is between 0.4 and 0.6, choose paper
//     IF number is between 0.7 and 0.9, choose scissors
// User input rock, paper, scissors
// IF computer generates rock and user scissors 
//     OR paper and user rock
//     OR scissors and user rock
//     then print "(computer thing) beats (user thing). You've lost!"
// ELSE print "(user thing) beats (computer thing)"

//    let rock = (Math.random() === 0.1 | 0.2 | 0.3)
//    let paper = (Math.random() === 0.4 | 0.5 | 0.6)
//   let scissors = (Math.random() === 0.7 | 0.8 | 0.9)


//    if (Math.random() <= 0.33) {
//    result = "rock";
//} else if (Math.random() >= 0.66) {
//    result = "scissors";
//} else {
//    result = "paper";
//}


function getComputerChoice(computerChoice) {
    computerChoice = Math.random()
    if (computerChoice <= 0.33) {
        return "rock";
    } else if (computerChoice >= 0.66) {
        return "scissors";
    } else {
        return "paper";
    }
}

function getPlayerChoice(playerChoice) {
    playerChoice = prompt("Rock, paper, scissors?");
    return (playerChoice.toLowerCase());
}

let playerScore = 0;
let computerScore = 0;


const playerHand = getPlayerChoice();
const computerHand = getComputerChoice();

function playRound(playerHand, computerHand) {
    if (playerHand === "rock" && computerHand === "scissors") {
        playerScore ++
        console.log("You've won! Rock beats scissors.");
        return playerScore;
    }
      else if (computerHand === "rock" && playerHand === "scissors") {
        computerScore ++
        console.log("You've lost. Rock beats scissors.");
        return computerScore;
    }
      else if (playerHand === "scissors" && computerHand === "paper") {
     computerScore ++
     console.log("You've lost. Rock beats scissors.");
     return computerScore;
    }
      else if (computerHand === "scissors" && playerHand === "paper") {
        computerScore ++
        console.log("You've lost. Rock beats scissors.");
        return computerScore;
    }
    
    }




