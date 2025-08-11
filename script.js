
// TO DO: FIX SCORING AND ADD playGame() FUNCTION.



// Scores

let playerScore = 0;
let computerScore = 0;
let score = ("Player: " + playerScore + " Computer: " + computerScore);

const playerHand = getPlayerChoice();
const computerHand = getComputerChoice();


// Choice functions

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

// Play functions

function playRound(playerHand, computerHand) {
    if (playerHand === "rock" && computerHand === "scissors") {
        playerScore ++;
        console.log("You've won! Rock beats scissors.",`\n`,score);
    }
      else if (computerHand === "rock" && playerHand === "scissors") {
        computerScore ++;
        console.log("You've lost. Rock beats scissors.",`\n`,score);
        return (computerScore); 
    }
      else if (playerHand === "scissors" && computerHand === "paper") {
        playerScore ++;
        console.log("You've won! Scissors beat paper.",`\n`,score);
        return (playerScore); 
    }
      else if (computerHand === "scissors" && playerHand === "paper") {
        computerScore ++;
        console.log("You've lost. Scissors beat paper.",`\n`,score);
        return (computerScore); 
    }
      else if (playerHand === "paper" && computerHand === "rock") {
        playerScore ++;
        console.log("You've won! Paper beats rock.",`\n`,score);
        return (playerScore); 
    }
      else if (computerHand === "paper" && playerHand === "rock") {
        computerScore ++;
        console.log("You've lost. Paper beats rock.",`\n`,score);
        return (computerScore); 
    }
      else if (playerHand === "rock" && computerHand === "rock") {
        playerScore ++;
        computerScore ++;
        console.log("It's a tie.",`\n`,score);
        return (playerScore, computerScore); 
    }
      else if (playerHand === "paper" && computerHand === "paper") {
        playerScore ++;
        computerScore ++;
        console.log("It's a tie.",`\n`,score);
        return (playerScore, computerScore); 
    }
      else if (playerHand === "scissors" && computerHand === "scissors") {
        playerScore ++;
        computerScore ++;
        console.log("It's a tie.",`\n`,score);
        return (playerScore, computerScore); 
    }

    // console.log(score)
    // console.log(playerScore, computerScore)
}

let gameCount = 0;

console.log(playRound(playerHand, computerHand));



function playGame(gameCount) {
/*         if (gameCount < 5) {
            playRound(playerHand, computerHand);
            gameCount ++;
            console.log(result)
        }

           if (gameCount === 5 && playerScore > computerScore) {
            console.log("You won the game!");
            return score, console.log(score); 
        } else if (gameCount === 5 && playerScore < computerScore) {
            console.log("You lost. Better luck next time!");
            return score, console.log(score); 
        } */
}




