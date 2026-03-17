const gameContainer = document.querySelector("#gameContainer")
const btnrestart = document.querySelector("#btnRestart")
let currentPlayer = "X";
let gridMorp = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
]
let gameOver = false


function play(cellContainer, i, j) {
    if (gameOver) {
        return
    }

    if (gridMorp[i][j] !== "") {
        return
    }

    const icon = document.createElement("img")

    if (currentPlayer === "X") {
        icon.src = "/assets/img/cockroach 11.49.40.svg"
    } else {
        icon.src = "/assets/img/spray 11.49.40.svg"
    }

    cellContainer.appendChild(icon)
    gridMorp[i][j] = currentPlayer

    if (winGame(currentPlayer)) {
        gameOver = true

        const winText = document.createElement("h2")
        winText.textContent = "Victoire !"

        const winContainer = document.createElement("div")
        winContainer.classList.add("winContainer")

        const smokeImg = document.createElement("img")
        smokeImg.src = "/assets/img/smoke.gif"
        smokeImg.classList.add("smokeImg")

        winContainer.appendChild(smokeImg)
        winContainer.appendChild(winText)
        gameContainer.appendChild(winContainer)

        return
    }

    if (drawGame()) {
        const winText = document.createElement("h2")
        winText.textContent = "Match nul !"

        const winContainer = document.createElement("div")
        winContainer.classList.add("winContainer")

        const smokeImg = document.createElement("img")
        smokeImg.src = "/assets/img/smoke.gif"
        smokeImg.classList.add("smokeImg")

        winContainer.appendChild(smokeImg)
        winContainer.appendChild(winText)
        gameContainer.appendChild(winContainer)
        return
    }

    currentPlayer = (currentPlayer === "X") ? "O" : "X"
}

function displayGrid() {
    gridMorp.forEach((row, i) => {
        const rowContainer = document.createElement("div")
        rowContainer.classList.add("row")
        gameContainer.appendChild(rowContainer)
        row.forEach((cell, j) => {
            const cellContainer = document.createElement("div")
            cellContainer.classList.add("cell")
            rowContainer.appendChild(cellContainer)

            cellContainer.addEventListener("click", function () {
                play(cellContainer, i, j)
            })
        })
    })
}

function winGame(player) {
    for (let row = 0; row < 3; row++) {
        if (gridMorp[row][0] === player && gridMorp[row][1] === player && gridMorp[row][2] === player) {
            return true;
        }
    }

    for (let col = 0; col < 3; col++) {
        if (gridMorp[0][col] === player && gridMorp[1][col] === player && gridMorp[2][col] === player) {
            return true;
        }
    }

    if (gridMorp[0][0] === player && gridMorp[1][1] === player && gridMorp[2][2] === player) {
        return true;
    }

    if (gridMorp[0][2] === player && gridMorp[1][1] === player && gridMorp[2][0] === player) {
        return true;
    }

    return false;
}

function drawGame() {
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
            if (gridMorp[row][col] === "") {
                return false
            }
        }
    }
    return true
}

function resetGame() {
    gridMorp = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""]
    ]
    gameOver = false
    currentPlayer = "X"
    gameContainer.innerHTML = ""

    displayGrid()
}


displayGrid()


