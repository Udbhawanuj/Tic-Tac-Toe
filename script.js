console.log("Welcome to Tic Tac Toe - Glass Edition");

let music = new Audio("win.mp3");
let boxes = document.querySelectorAll(".tile");
let boxtext = document.querySelectorAll(".boxtext");
let info = document.querySelector(".info");
let image = document.querySelector(".image");

let turn = "X";
let isgameover = false;

const changeTurn = () => (turn === "X" ? "O" : "X");

Array.from(boxes).forEach((element) => {
  element.classList.add("hover");
});

const checkWin = () => {
  let wins = [
    [0, 1, 2, 0, -12, 0],
    [3, 4, 5, 0, 0, 0],
    [6, 7, 8, 0, 12, 0],
    [0, 3, 6, -12, 0, 90],
    [1, 4, 7, 0, 0, 90],
    [2, 5, 8, 12, 0, 90],
    [0, 4, 8, 0, 0, 45],
    [2, 4, 6, 0, 0, -45],
  ];

  wins.forEach((e) => {
    if (
      boxtext[e[0]].innerText === boxtext[e[1]].innerText &&
      boxtext[e[2]].innerText === boxtext[e[1]].innerText &&
      boxtext[e[0]].innerText !== ""
    ) {
      boxes[e[0]].classList.add("background");
      boxes[e[1]].classList.add("background");
      boxes[e[2]].classList.add("background");

      boxtext[e[0]].style.color = "#ffffff";
      boxtext[e[1]].style.color = "#ffffff";
      boxtext[e[2]].style.color = "#ffffff";

      info.innerText = boxtext[e[0]].innerText + " Won!";
      isgameover = true;

      image.getElementsByTagName("img")[0].style.width = "140px";

      const line = document.querySelector(".line");
      line.style.width = "95%";
      line.style.transform = `translate(${e[3]}vw, ${e[4]}vw) rotate(${e[5]}deg)`;

      music.play();

      Array.from(boxes).forEach((element) => {
        element.classList.remove("hover");
      });
    }
  });
};

Array.from(boxes).forEach((element) => {
  let inner = element.querySelector(".boxtext");
  element.addEventListener("click", () => {
    if (!isgameover && inner.innerText === "") {
      inner.innerText = turn;
      applyColor();
      checkWin();

      if (!isgameover) {
        turn = changeTurn();
        info.innerText = "Turn for " + turn;
      }
    }
  });
});

function applyColor() {
  Array.from(boxes).forEach((element) => {
    let inner = element.querySelector(".boxtext");
    if (inner.innerText === "X") inner.style.color = "#ff5c7b";
    if (inner.innerText === "O") inner.style.color = "#ffd66b";
  });
}

reset.addEventListener("click", () => {
  Array.from(boxtext).forEach((element) => {
    element.innerText = "";
    element.style.color = "#ffffff";
  });

  turn = "X";
  isgameover = false;

  info.innerText = "Turn for " + turn;

  image.getElementsByTagName("img")[0].style.width = "0px";

  const line = document.querySelector(".line");
  line.style.width = "0%";
  line.style.transform = "translate(0, 0) rotate(0deg)";

  resetBackground();

  Array.from(boxes).forEach((element) => {
    element.classList.add("hover");
  });
});

function resetBackground() {
  Array.from(document.querySelectorAll(".tile")).forEach((element) => {
    element.classList.remove("background");
  });
}
