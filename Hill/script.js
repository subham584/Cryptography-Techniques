function charToNum(c) {
    return c.charCodeAt(0) - 65;
}

function numToChar(n) {
    return String.fromCharCode((n % 26) + 65);
}

function generateKeyMatrix(key) {
    key = key.toUpperCase().replace(/[^A-Z]/g, "");
    if (key.length !== 4) {
        alert("Key must be exactly 4 letters for 2x2 Hill Cipher.");
        return null;
    }
    return [
        [charToNum(key[0]), charToNum(key[1])],
        [charToNum(key[2]), charToNum(key[3])]
    ];
}

function modInverse(a, m) {
    a = (a % m + m) % m;
    for (let x = 1; x < m; x++) {
        if ((a * x) % m === 1) return x;
    }
    return null;
}

// 2x2 matrix ka inverse (under mod 26)
function invertKeyMatrix(matrix) {
    let [[a, b], [c, d]] = matrix;

    let det = (a * d - b * c) % 26;
    if (det < 0) det += 26;

    let invDet = modInverse(det, 26);
    if (invDet === null) {
        alert("Key matrix is not invertible. Try a different key");
        return null;
    }

    // Formula: adjugate * determinant inverse (mod 26)
    return [
        [(d * invDet) % 26, ((-b + 26) * invDet) % 26], 
        [((-c + 26) * invDet) % 26, (a * invDet) % 26]
    ];
}

function hillCipher(inputText, key, encrypting = true) {
    inputText = inputText.toUpperCase().replace(/[^A-Z]/g, "");
    if (inputText.length % 2 !== 0) inputText += "X";

    let keyMatrix = generateKeyMatrix(key);
    if (!keyMatrix) return "";

    if (!encrypting) {
        keyMatrix = invertKeyMatrix(keyMatrix);
        if (!keyMatrix) return "";
    }

    let result = "";
    for (let i = 0; i < inputText.length; i += 2) {
        let a = charToNum(inputText[i]);
        let b = charToNum(inputText[i + 1]);

        // matrix multiplication mod 26
        let x = (a * keyMatrix[0][0] + b * keyMatrix[0][1]) % 26;
        let y = (a * keyMatrix[1][0] + b * keyMatrix[1][1]) % 26;

        result += numToChar(x) + numToChar(y);
    }

    return result;
}

function encrypt() {
    const inputText = document.getElementById("input-text").value.trim();
    let key = document.getElementById("key").value.trim();

    if (!key.match(/^[a-zA-Z]+$/)) {
        alert("Please enter a valid key (alphabets only). Eg: HILL");
        return;
    }

    const encryptedText = hillCipher(inputText, key, true);
    document.getElementById("output-text").value = encryptedText;
}

function decrypt() {
    const inputText = document.getElementById("input-text").value.trim();
    let key = document.getElementById("key").value.trim();

    if (!key.match(/^[a-zA-Z]+$/)) {
        alert("Please enter a valid key (alphabets only). Eg: HILL");
        return;
    }

    const decryptedText = hillCipher(inputText, key, false);
    document.getElementById("output-text").value = decryptedText;
}

function reset() {
    document.getElementById("input-text").value = "";
    document.getElementById("output-text").value = "";

    document.getElementById("key").value = "HILL";
}