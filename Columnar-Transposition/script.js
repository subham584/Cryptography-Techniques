function columnarCipher(inputText, key, isEncrypting = true) {
    inputText = inputText.replace(/\s+/g, "");
    key = key.toUpperCase();

    let keyOrder = key.split("").map((char, index) => ({ char, index }))
        .sort((a, b) => a.char.localeCompare(b.char)) // alphabetically sort
        .map((item, order) => ({ ...item, order }));

    keyOrder.sort((a, b) => a.index - b.index);
    let order = keyOrder.map(obj => obj.order);

    const numCols = key.length;
    const numRows = Math.ceil(inputText.length / numCols);

    if (isEncrypting) {
        let grid = Array.from({ length: numRows }, () => Array(numCols).fill(""));

        let k = 0;
        for (let r = 0; r < numRows; r++) {
            for (let c = 0; c < numCols; c++) {
                if (k < inputText.length) {
                    grid[r][c] = inputText[k++];
                }
            }
        }

        let result = "";
        for (let c = 0; c < numCols; c++) {
            let colIndex = order.indexOf(c);
            for (let r = 0; r < numRows; r++) {
                if (grid[r][colIndex]) {
                    result += grid[r][colIndex];
                }
            }
        }
        return result;
    } else {
        let colLengths = Array(numCols).fill(Math.floor(inputText.length / numCols));
        for (let i = 0; i < inputText.length % numCols; i++) {
            colLengths[order.indexOf(i)]++;
        }

        let grid = Array.from({ length: numRows }, () => Array(numCols).fill(""));
        let k = 0;
        for (let c = 0; c < numCols; c++) {
            let colIndex = order.indexOf(c);
            for (let r = 0; r < colLengths[c]; r++) {
                grid[r][colIndex] = inputText[k++];
            }
        }

        let result = "";
        for (let r = 0; r < numRows; r++) {
            for (let c = 0; c < numCols; c++) {
                if (grid[r][c]) {
                    result += grid[r][c];
                }
            }
        }
        return result;
    }
}

function encrypt() {
    const inputText = document.getElementById("input-text").value.trim();
    let key = document.getElementById("key").value.trim();

    if (!key.match(/^[A-Za-z]+$/)) {
        alert("Key must be alphabetic only");
        return;
    }

    const encryptedText = columnarCipher(inputText, key, true);
    document.getElementById("output-text").value = encryptedText;
}

function decrypt() {
    const inputText = document.getElementById("input-text").value.trim();
    let key = document.getElementById("key").value.trim();

    if (!key.match(/^[A-Za-z]+$/)) {
        alert("Key must be alphabetic only.");
        return;
    }

    const decryptedText = columnarCipher(inputText, key, false);
    document.getElementById("output-text").value = decryptedText;
}

function reset() {
    document.getElementById("input-text").value = "";
    document.getElementById("output-text").value = "";
    document.getElementById("key").value = "KEY";
}