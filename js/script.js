document.querySelector(".material-symbols-outlined").addEventListener("click", () => {
    const body = document.querySelector("body");

    body.classList.toggle("dark-theme-toggle");

    if(body.classList.contains("dark-theme-toggle")) {
        document.querySelector(".material-symbols-outlined").innerHTML = "light_mode";
    } else {
        document.querySelector(".material-symbols-outlined").innerHTML = "dark_mode";
    }

});


// Random Password Generator
function generateRandomPassword() {
    // characters--------
    const uppercase = "ABCDEFGHIJKLMNOPQRESTUVWXYZ"; // English uppercase
    const lowercase = "abcdefghijklmnopqrstuvwxyz"; //English lowerrcase
    const numbers = "0123456789"; // English Numser
    const symbols = '~`!@#$%^&*()_-+={[}]|\:;\"\'<,>.?/'; // Symbols
    const allChars = uppercase + lowercase + numbers + symbols;

    // Password---------
    let passwordLength = 12;
    let password = "";

    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += symbols[Math.floor(Math.random() * symbols.length)];

    // Generate Password---------
    while(passwordLength > password.length) {
        password += allChars[Math.floor(Math.random() * allChars.length)];
    }

    document.querySelector("#randome-password").value = password;
}

document.querySelector("#generate").addEventListener("click", () => {
    password = "";
    generateRandomPassword();
});