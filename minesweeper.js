let mines = [];
let playable = true;
let untouched = []; // 存放未被点击的非雷格子 ID

function newGame() {
    console.log("New Game button clicked!");

    let Board = document.querySelector("#Board");
    Board.innerHTML = "";
    mines = [];
    untouched = []; // 清空未点击数组
    playable = true; // 游戏重新可玩

    for (let i = 0; i < 400; i++) {
        let tile = document.createElement("div");
        tile.id = "tile_" + i;
        tile.className = "tile";

        tile.addEventListener("click", function() {
            touchTile(tile.id);
        });

        if (Math.random() < 0.10) {
            mines.push(tile.id);
        } else {
            untouched.push(tile.id); // 只有非雷格子才加入
        }

        Board.appendChild(tile);
    }

    console.log("Mines:", mines);
    console.log("Untouched non-mine tiles:", untouched.length);
}

function touchTile(tileId) {
    if (!playable) return;

    let tile = document.getElementById(tileId);

    if (tile.className === "clear" || tile.className === "bomb") return;

    if (mines.includes(tileId)) {
        tile.className = "bomb";
        tile.textContent = "*";
        playable = false;
        alert("Boom! You hit a mine.");
    } else {
        tile.className = "clear";

        // 从 untouched 数组移除
        let index = untouched.indexOf(tileId);
        if (index > -1) untouched.splice(index, 1);

        let count = mineNeighbours(tileId);
        if (count > 0) {
            tile.textContent = count;
        } else {
            let neighbours = getNeighbours(tileId);
            for (let n of neighbours) {
                touchTile(n);
            }
        }

        // 检查胜利
        if (untouched.length === 0) {
            playable = false;
            alert("Congratulations! You won!");
        }
    }
}

function getNeighbours(tileId) {
    let index = parseInt(tileId.split("_")[1]); // 获取格子数字
    let neighbours = [];

    let row = Math.floor(index / 20);
    let col = index % 20;

    for (let r = row - 1; r <= row + 1; r++) {
        for (let c = col - 1; c <= col + 1; c++) {
            if (r >= 0 && r < 20 && c >= 0 && c < 20) { // 边界判断
                let nIndex = r * 20 + c;
                if (nIndex !== index) { // 排除自己
                    neighbours.push("tile_" + nIndex);
                }
            }
        }
    }

    return neighbours;
}

function mineNeighbours(tileId) {
    let neighbours = getNeighbours(tileId);
    let count = 0;

    for (let n of neighbours) {
        if (mines.includes(n)) count++;
    }

    return count;
}

let newButton = document.querySelector("#newGame");
newButton.addEventListener("click", newGame);
