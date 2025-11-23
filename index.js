let numOne = 10;
let numTwo = 13;
let cards=[numOne,numTwo,77]
let sum = numOne + numTwo;
let message = " ";
const messageR=document.getElementById("gameEl")
const card=document.getElementById("cards")
const sumResult=document.getElementById("sum")
const hasBlackJack=false
const isAlive=true

function playGame() {
   
    card.textContent= "cards:" + numOne + " "+numTwo
     sumResult.textContent="sum : "+sum
    for (let i=0; i<cards.length;i++){
      card.textContent+=cards[i]+ " "
    }
     if (sum < 21) {
    message = "Do you want to draw new card?";
     messageR.textContent=message
  }
   
  else if (sum > 21) {
    message = "You are out of game";
    isAlive=false
   
  } else if (sum === 21) {
    message = "Hurrah! you won the game";
    hasBlackJack=true
  } 
  console.log(message)
}
function addCard(){
  playGame()

}
