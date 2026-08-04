const box_img = document.querySelectorAll(".choice");
const User = document.querySelector("#You");
const Computer = document.querySelector("#Comp");
const msg = document.querySelector(".msg");

let arr = ['rock', 'paper', 'scissor'];

let compcount = 0;
let usercount = 0;
box_img.forEach((box) => {
    box.addEventListener("click", () => {

        let CompVal = Math.floor(Math.random() * 3);
        
        
        if (box.id == arr[CompVal]) {
            msg.innerText = "Its a Draw";
        }
        else {
            if (box.id === "rock" && arr[CompVal] === "paper") {
                msg.innerText = "Paper beats Rock";
                compcount++;
                Computer.innerText = compcount;
            }
            else if (box.id === "rock" && arr[CompVal] === "scissor") {
                msg.innerText = "Rock beats Scissor";
                usercount++
                User.innerText = usercount;
            }
            else if (box.id === "paper" && arr[CompVal] === "rock") {
                msg.innerText = "Paper beats Rock";
                usercount++
                User.innerText = usercount;
            }
            else if (box.id === "paper" && arr[CompVal] === "scissor") {
                msg.innerText = "Scissor beats Paper";
                compcount++;
                Computer.innerText = compcount;
            }
            else if (box.id === "scissor" && arr[CompVal] === "rock") {
                msg.innerText = "Rock beats Scissor";
                compcount++;
                Computer.innerText = compcount;
            }
            else if (box.id === "scissor" && arr[CompVal] === "paper") {
        msg.innerText = "Scissor beats Paper";
        usercount++
        User.innerText = usercount;
    }
}
        
    });
});


    //    GPT
// const box_img = document.querySelectorAll(".choice");
// const User = document.querySelector("#You");
// const Computer = document.querySelector("#Comp");
// const msg = document.querySelector(".msg");

// const arr = ["rock", "paper", "scissor"];

// let usercount = 0;
// let compcount = 0;

// box_img.forEach((box) => {
//     box.addEventListener("click", () => {

//         const computer = arr[Math.floor(Math.random() * 3)];

//         if (box.id === computer) {
//             msg.innerText = "It's a Draw";
//             return;
//         }

//         if (
//             (box.id === "rock" && computer === "scissor") ||
//             (box.id === "paper" && computer === "rock") ||
//             (box.id === "scissor" && computer === "paper")
//         ) {
//             usercount++;
//             User.innerText = usercount;
//             msg.innerText = `${box.id} beats ${computer}`;
//         } else {
//             compcount++;
//             Computer.innerText = compcount;
//             msg.innerText = `${computer} beats ${box.id}`;
//         }
//     });
// });