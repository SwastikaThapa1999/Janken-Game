const hands = ["✊", "✌", "✋"];
const results = ["Win","Lose","Draw"];
//ひょうじする場所
const playerText = document.querySelector("#player");
const computerText = document.querySelector("#computer");
const resultText = document.querySelector("#result");
//はんていのかんすう
function play(playerHand) {
    const computerHand=Math.floor(Math.random() * 3); //0 or 1 or 2
    let result
    //判定 はんてい
    // result 0:かち 1:まけ 2:even
    if (playerHand === computerHand){
        result=2;
    } else if (playerHand===0 && computerHand===1){
        result=0;
    } else if (playerHand===1 && computerHand===2){
        result=0;
    } else if (playerHand===2 && computerHand===0){
        result=0;
    } else {
        result=1;
    }

    playerText.textContent = hands[playerHand];
    computerText.textContent = hands[computerHand];
    resultText.textContent = results[result];
}
document.querySelector("#guBtn").addEventListener("click", () => play(0))
document.querySelector("#chokiBtn").addEventListener("click", () => play(1))
document.querySelector("#paBtn").addEventListener("click", () => play(2))