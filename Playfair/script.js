function generateMatrix(key) {
    key = key.toUpperCase().replace(/J/g, "I");
    let matrix = [];
    let used = {};

    for (let char of key) {
        if (/[A-Z]/.test(char) && !used[char]) {
            matrix.push(char);
            used[char] = true;
        }
    }

    for (let i = 65; i <= 90; i++) {
        let char = String.fromCharCode(i);
        if (char === "J") continue;
        if (!used[char]) {
            matrix.push(char);
            used[char] = true;
        }
    }

    let grid = [];
    for (let i = 0; i < 25; i += 5) {
        grid.push(matrix.slice(i, i + 5));
    }
    return grid;
}

function findPosition(grid, letter) {
    if (letter === "J") letter = "I";
    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
            if (grid[row][col] === letter) return [row, col];
        }
    }
    return null;
}

function formatText(text) {
    text = text.toUpperCase().replace(/[^A-Z]/g, "").replace(/J/g, "I");
    let result = "";

    for (let i = 0; i < text.length; i++) {
        result += text[i];
        if (i < text.length - 1 && text[i] === text[i + 1]) {
            result += "X";
        }
    }

    if (result.length % 2 !== 0) result += "X";
    return result;
}

function processPair(grid, a, b, encrypting = true) {
    let [row1, col1] = findPosition(grid, a);
    let [row2, col2] = findPosition(grid, b);

    if (row1 === row2) {
        // Same row -> shift horizontally
        return [
            grid[row1][(col1 + (encrypting ? 1 : 4)) % 5],
            grid[row2][(col2 + (encrypting ? 1 : 4)) % 5]
        ];
    } else if (col1 === col2) {
        // Same column -> shift vertically
        return [
            grid[(row1 + (encrypting ? 1 : 4)) % 5][col1],
            grid[(row2 + (encrypting ? 1 : 4)) % 5][col2]
        ];
    } else {
        // Rectangle case -> swap columns
        return [grid[row1][col2], grid[row2][col1]];
    }
}

function playfairCipher(inputText, key, encrypting = true) {
    let grid = generateMatrix(key);
    let formatted = formatText(inputText);
    let result = "";

    for (let i = 0; i < formatted.length; i += 2) {
        let pair = processPair(grid, formatted[i], formatted[i + 1], encrypting);
        result += pair[0] + pair[1];
    }

    return result;
}

function encrypt() {
    const inputText = document.getElementById("input-text").value.trim();
    let key = document.getElementById("key").value.trim();

    if (!key.match(/^[a-zA-Z]+$/)) {
        alert("Please enter a valid key (alphabets only).");
        return;
    }

    const encryptedText = playfairCipher(inputText, key, true);
    document.getElementById("output-text").value = encryptedText;
}

function decrypt() {
    const inputText = document.getElementById("input-text").value.trim();
    let key = document.getElementById("key").value.trim();

    if (!key.match(/^[a-zA-Z]+$/)) {
        alert("Please enter a valid key (alphabets only).");
        return;
    }

    const decryptedText = playfairCipher(inputText, key, false);
    document.getElementById("output-text").value = decryptedText;
}

function reset() {
    document.getElementById("input-text").value = "";
    document.getElementById("output-text").value = "";

    document.getElementById("key").value = "KEY";
}