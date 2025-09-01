function vigenereCipher(inputText, key, isEncrypting = true) {
    let result = "";
    key = key.toLowerCase();
    let k = 0;   //Track index key

    for (let i = 0; i < inputText.length; i++) {
        let ch = inputText[i];
        let code = inputText.charCodeAt(i);

        if (code >= 65 && code <= 90) {
            // Uppercase letters
            let shift = key.charCodeAt(k % key.length) - 97;
            let base = 65; // 'A'
            let newCode = (code - base + (isEncrypting ? shift : -shift) + 26) % 26 + base;
            result += String.fromCharCode(newCode);
            k++;
        } else if (code >= 97 && code <= 122) {
            // Lowercase letter
            let shift = key.charCodeAt(k % key.length) - 97;
            let base = 97; // 'a'
            let newCode = (code - base + (isEncrypting ? shift : -shift) + 26) % 26 + base;
            result += String.fromCharCode(newCode);
            k++;
        } else {
            result += ch;
        }
    }

    return result;
}

function encrypt() {
    let inputText = document.getElementById("input-text").value.trim();
    let key = document.getElementById("key").value.trim();

    if (!/^[a-zA-Z]+$/.test(key)) {
        alert("Key sirf alphabets honi chahiye!");
        return;
    }

    let encrypted = vigenereCipher(inputText, key, true);
    document.getElementById("output-text").value = encrypted;
}

function decrypt() {
    let inputText = document.getElementById("input-text").value.trim();
    let key = document.getElementById("key").value.trim();

    if (!/^[a-zA-Z]+$/.test(key)) {
        alert("Key sirf alphabets honi chahiye!");
        return;
    }

    let decrypted = vigenereCipher(inputText, key, false);
    document.getElementById("output-text").value = decrypted;
}

function reset() {
    document.getElementById("input-text").value = "";
    document.getElementById("output-text").value = "";

    document.getElementById("key").value = "KEY";
}