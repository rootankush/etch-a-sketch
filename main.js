const GRIDSIDE = 600;
let squaresPerSide = 16;

const sketchArea = document.getElementById("sketch-area");
const sizeChange = document.getElementById("size-change");
const resetBtn = document.getElementById("resetBtn");
sketchArea.style.width = sketchArea.style.height = `${GRIDSIDE}px`;

function setBackground() {
  const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  this.style.backgroundColor = randomColor;
}

function creatGridCells() {
  const numOfSquares = squaresPerSide * squaresPerSide;
  const widthOrHeight = `${GRIDSIDE / squaresPerSide - 2}px`;

  for (let i = 0; i < numOfSquares; i++) {
    const gridCell = document.createElement("div");

    gridCell.style.width = gridCell.style.height = widthOrHeight;
    gridCell.classList.add("cell");

    sketchArea.appendChild(gridCell);

    gridCell.addEventListener("mouseover", setBackground);
  }
}

creatGridCells(squaresPerSide);

function removeGridCells() {
  while (sketchArea.firstChild) {
    sketchArea.removeChild(sketchArea.firstChild);
  }
}

sizeChange.addEventListener("click", function () {
  squaresPerSide = prompt("Squares Per Side");
  removeGridCells();
  creatGridCells(squaresPerSide);
});

resetBtn.addEventListener("click", function () {
  removeGridCells();
  creatGridCells();
});
