    let board = ["", "", "", "", "", "", "", "", ""];
    let currentPlayer = "X";
    let active = true;

    const winPatterns = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    const boardDiv = document.getElementById("board");

    function drawBoard() {
        boardDiv.innerHTML = "";
        board.forEach((value, index) => {
            const btn = document.createElement("div");
            btn.classList.add("square");
            btn.textContent = value;
            btn.setAttribute("data-index", index);
            btn.onclick = () => handleClick(index);
            boardDiv.appendChild(btn);
        });
    }

    function handleClick(index) {
        if (!active || board[index] !== "") return;

        board[index] = currentPlayer;
        drawBoard();
        checkWinner();

        if (active) {
            currentPlayer = currentPlayer === "X" ? "O" : "X";
            updateStatus();
        }
    }

    function updateStatus() {
        document.getElementById("status").textContent =
            `Next player: ${currentPlayer}`;
        document.getElementById("turnBadge").textContent =
            `${currentPlayer}'s TURN`;
    }

    function checkWinner() {
        for (let pattern of winPatterns) {
            const [a, b, c] = pattern;

            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                active = false;
                document.getElementById("status").textContent =
                    `Winner: ${board[a]}`;

                // highlight winning line
                pattern.forEach(i => {
                    document.querySelector(`[data-index='${i}']`)
                        .classList.add("winner");
                });
                return;
            }
        }

        if (!board.includes("")) {
            active = false;
            document.getElementById("status").textContent = "Draw!";
        }
    }

    function resetGame() {
        board = ["", "", "", "", "", "", "", "", ""];
        currentPlayer = "X";
        active = true;
        updateStatus();
        drawBoard();
    }

    drawBoard();