function railFenceCipher(inputText, key, encrypting = true) {
    inputText = inputText.replace(/[^A-Za-z]/g, "");
    key = parseInt(key);

    if (isNaN(key) || key < 2) {
        alert("Key must be a number greater than 1.");
        return "";
    }

    if (encrypting) {
        //Encryption
        let rails = Array.from({ length: key }, () => []);
        let rail = 0;
        let direction = 1;     // 1 = down, -1 = up

        for (let char of inputText) {
            rails[rail].push(char);
            rail += direction;

            // Rail ke end points par direction change
            if (rail === 0 || rail === key - 1) {
                direction *= -1;
            }
        }

        return rails.flat().join("");
    } else {
        //Decryption
        let pattern = [];
        let rail = 0, direction = 1;

        for (let i = 0; i < inputText.length; i++) {
            pattern.push(rail);
            rail += direction;
            if (rail === 0 || rail === key - 1) {
                direction *= -1;
            }
        }

        let rails = Array.from({ length: key }, () => []);
        let index = 0;

        for (let r = 0; r < key; r++) {
            for (let i = 0; i < pattern.length; i++) {
                if (pattern[i] === r) {
                    rails[r].push(inputText[index]);
                    index++;
                }
            }
        }

        let result = "";
        let railIndices = Array(key).fill(0);

        for (let p of pattern) {
            result += rails[p][railIndices[p]];
            railIndices[p]++;
        }

        return result;
    }
}

function encrypt() {
    const inputText = document.getElementById("input-text").value.trim();
    let key = document.getElementById("key").value.trim();

    const encryptedText = railFenceCipher(inputText, key, true);
    document.getElementById("output-text").value = encryptedText;
}

function decrypt() {
    const inputText = document.getElementById("input-text").value.trim();
    let key = document.getElementById("key").value.trim();

    const decryptedText = railFenceCipher(inputText, key, false);
    document.getElementById("output-text").value = decryptedText;
}

function reset() {
    document.getElementById("input-text").value = "";
    document.getElementById("output-text").value = "";

    document.getElementById("key").value = 3;
}