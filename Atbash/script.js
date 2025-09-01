function atbashCipher(inputText) {
    let resultText = "";

    for (let i = 0; i < inputText.length; i++) {
        const charCode = inputText.charCodeAt(i);

        if (charCode >= 65 && charCode <= 90) {  
            // Uppercase A-Z
            resultText += String.fromCharCode(90 - (charCode - 65));
        } 
        else if (charCode >= 97 && charCode <= 122) {  
            // Lowercase a-z
            resultText += String.fromCharCode(122 - (charCode - 97));
        } 
        else {
            // Non-alphabetic character same hi rahega (spaces, symbol, etc.)
            resultText += inputText[i];
        }
    }

    return resultText;
}

function encrypt() {
    const inputText = document.getElementById("input-text").value.trim();
    const encryptedText = atbashCipher(inputText);
    document.getElementById("output-text").value = encryptedText;
}

function decrypt() {
    const inputText = document.getElementById("input-text").value.trim();
    const decryptedText = atbashCipher(inputText);
    document.getElementById("output-text").value = decryptedText;
}

function reset() {
    document.getElementById("input-text").value = "";
    document.getElementById("output-text").value = "";
}