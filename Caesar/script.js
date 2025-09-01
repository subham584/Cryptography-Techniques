function caesarCipher(inputText, key, isEncrypting = true) {
    let resultText = "";

    for (let i = 0; i < inputText.length; i++) {
        const charCode = inputText.charCodeAt(i);

        if (charCode >= 65 && charCode <= 90) {  // Uppercase letters
            resultText += String.fromCharCode(((charCode - 65 + (isEncrypting ? key : -key) + 26) % 26) + 65);
        }
        else if (charCode >= 97 && charCode <= 122) {  // Lowercase letters
            resultText += String.fromCharCode(((charCode - 97 + (isEncrypting ? key : -key) + 26) % 26) + 97);
        }
        else {  // Non-alphabetic characters same hi rahega (spaces, symbol, etc.)
            resultText += inputText[i];
        }
    }
    return resultText;
}

function encrypt() {
    const inputText = document.getElementById("input-text").value.trim();
    let key = parseInt(document.getElementById("key").value);

    // Validate the key
    if (isNaN(key) || key < 1 || key > 25) {
        alert("Please enter a valid key between 1 and 25.");
        return;
    }

    // Encrypt the message and display it
    const encryptedText = caesarCipher(inputText, key, true);
    document.getElementById("output-text").value = encryptedText;
}

function decrypt() {
    const inputText = document.getElementById("input-text").value.trim();
    let key = parseInt(document.getElementById("key").value);

    // Validate the key
    if (isNaN(key) || key < 1 || key > 25) {
        alert("Please enter a valid key between 1 and 25");
        return;
    }

    // Decrypt the message and display it
    const decryptedText = caesarCipher(inputText, key, false);
    document.getElementById("output-text").value = decryptedText;
}

function reset() {
    document.getElementById("input-text").value = "";
    document.getElementById("output-text").value = "";

    document.getElementById("key").value = 3;
}