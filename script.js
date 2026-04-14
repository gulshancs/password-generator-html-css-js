const passwordEl = document.getElementById("password");
const lengthEl = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercaseEl = document.getElementById("uppercase");
const lowercaseEl = document.getElementById("lowercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");

lengthEl.addEventListener("input", () => {
    lengthValue.innerText = lengthEl.value;
});

function generatePassword() {
    let length = lengthEl.value;
    let chars = "";

    if (uppercaseEl.checked) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lowercaseEl.checked) chars += "abcdefghijklmnopqrstuvwxyz";
    if (numbersEl.checked) chars += "0123456789";
    if (symbolsEl.checked) chars += "!@#$%^&*()_+[]{}|;:,.<>?";

    if (chars === "") {
        alert("Please select at least one option!");
        return;
    }

    let password = "";
    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    passwordEl.value = password;
}

function copyPassword() {
    if (passwordEl.value === "") {
        alert("Generate password first!");
        return;
    }

    passwordEl.select();
    document.execCommand("copy");
    alert("Password copied!");
}