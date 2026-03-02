let humanScore = 0;
let computerScore = 0;

const buttons = document.querySelectorAll('.choice');
const playerScoreEl = document.querySelector('#player-score');
const cpuScoreEl = document.querySelector('#cpu-score');
const resultText = document.querySelector('#result-text');

buttons.forEach(function(button){
    button.addEventListener('click',function(){
        const humanChoice = button.classList[1];
        console.log(humanChoice);

        const computerChoice = getComputerChoice();
        console.log("CPU:", computerChoice);

        const result = playRound(humanChoice, computerChoice);
        console.log("Result:", result);

        if (result === "win") {
            humanScore++;
        }  
        else if (result === "lose") {
            computerScore++;
        }

        playerScoreEl.textContent = humanScore;
    	cpuScoreEl.textContent = computerScore;

        if (result === "win") {
            resultText.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
        }
        
        else if (result === "lose") {
        resultText.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
        }
        
        else {
            resultText.textContent = `Draw! Both chose ${humanChoice}`;
        }
    });
});





















function getComputerChoice(){
    const variants=["rock","scissors","paper"];//добавил 3 возможных варианта вывода
    const number=Math.floor(Math.random()*3); // через маф рандом определи 3 числа которые надо будет привязать к вариантам
    const result=variants[number];
        return result;
}

function playRound(humanChoice,computerChoice){
    humanChoice=humanChoice.toLowerCase();
        if (humanChoice===computerChoice){
        return "draw"
        }

        else if((humanChoice==="rock"&&computerChoice==="scissors") || (humanChoice==="scissors"&&computerChoice==="paper") || (humanChoice==="paper"&&computerChoice==="rock")){
        return "win"
        }

        else {
        return "lose"
        }
}
            