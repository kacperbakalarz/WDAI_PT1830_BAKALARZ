document.getElementById('passwordForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const min = parseInt(document.getElementById('mindlug').value);
    const max = parseInt(document.getElementById('maxdlug').value);
    const includeCapital = document.getElementById('capital').checked;
    const includeSpecial = document.getElementById('special').checked;

    if (min > max) {
        alert("Minimalna długość nie może być większa niż maksymalna!");
        return;
    }
    const lowerChars = "abcdefghijklmnopqrstuvwxyz";
    const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const specialChars = "!@#$%^&*()_+-=[]{}|;':\",./<>?";
    
    let availableChars = lowerChars;

    if (includeCapital) {
        availableChars += upperChars;
    }
    if (includeSpecial) {
        availableChars += specialChars;
    }

    const passwordLength = Math.floor(Math.random() * (max - min + 1)) + min;

    let generatedPassword = "";
    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * availableChars.length);
        generatedPassword += availableChars[randomIndex];
    }
    alert("Wygenerowane hasło: " + generatedPassword);
});