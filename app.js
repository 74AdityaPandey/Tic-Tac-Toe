let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnX = true; //playerX, playerO


const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

let count = 0;

const resetGame = () => {
    turnX = true;
    enableBoxes();
    msgContainer.classList.add("hide");
    count = 0;
}

boxes.forEach((box) => {
    box.addEventListener("click",() => {
        count++;
        if(turnX){
            box.innerText = "X";
            box.classList.add("x");
            turnX = false;
        }else{
            box.innerText = "O";
            box.classList.add("o");
            turnX = true;
        }
        box.disabled = true;

        checkWinner();
    })
});


const disableBoxes = () => {
    for (let box of boxes){
        box.disabled = true;
    }
};


const enableBoxes = () => {
    for (let box of boxes){
        box.disabled = false;
        box.innerText = ""
        box.classList.remove("x","o");
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const showDraw = () => {
    msg.innerText = "Match Draws";
    msgContainer.classList.remove("hide");
};

const checkWinner = () => {
    for(let pattern of winPatterns){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos1Val === pos2Val && pos2Val === pos3Val){
            showWinner(pos1Val);
            return;
        }
    }

    if(count === 9){
        showDraw();
    }
};

newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);