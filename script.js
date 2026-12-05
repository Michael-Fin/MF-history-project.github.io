function showTab(tabID, clickedButton) {
    // hide panels
    const panels = document.querySelectorAll('.tab-panel');
    for (let i = 0; i < panels.length; i++) {
        panels[i].classList.remove('active');
    }

    // unhighlight buttons
    const buttons = document.querySelectorAll('.tab-button');
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active');
    }

    // show clicked panel, and highlight that button
    document.getElementById(tabID).classList.add('active');
    clickedButton.classList.add('active');
}

function routeCipher(plaintext, columns, key) {
    if (plaintext === "") {
        return ""
    }
    const words = plaintext.split(' ');
    const keys = key.split(' ');

    if (keys.length != columns) {
        return ""
    }

    const arbitraryWords = [
        "sell", "neck", "engine", "kept", "road", "thought", 
        "melody", "provide", "look", "as", "mean", "ocean", 
        "anger", "simple", "winter", "skill", "letter", "soft", 
        "list", "colony", "success", "may", "send"
    ]

    const grid = [];
    let index = 0;

    while (index < words.length) {
        const row = [];
        for (let j = 0; j < columns; j++) {
            if (index < words.length) {
                row.push(words[index]);
            } else {
                const randomIndex = Math.floor(Math.random() * 24);
                row.push(arbitraryWords[randomIndex]);
            }
            index++;
        } 
        grid.push(row);
    }

    const encrypted = [];
    for (const keyCol of keys) {
        const col = parseInt(keyCol[0]) - 1;
        const direction = keyCol[1];

        const column = grid.map(row => row[col]);
        const colLen = column.length - 1;

        for (let i = 0; i <= colLen; i++) {
            const dirLower = direction.toLowerCase();
            if (dirLower === 'u') {
                encrypted.push(column[colLen - i])
            } else {
                encrypted.push(column[i]);
            }
        }

        const randomIdx = Math.floor(Math.random() * 23);
        encrypted.push(arbitraryWords[randomIdx]);
    }

    return (encrypted.join(' '))
}

function substitutionCipher(plaintext, key) {
    const alphabet = [
        "A", "B", "C", "D", "E", "F", "G", "H", 
        "I", "J", "K", "L", "M", "N", "O", "P", 
        "Q", "R", "S", "T", "U", "V", "W", "X", 
        "Y", "Z"
    ];

    var isAlpha = function(ch){ // Checks if character is alphabetic
        return /^[A-Z]$/i.test(ch);
    }

    const keyAlphabet = key.split('').map(char => char.toUpperCase());
    const plaintextArray = plaintext.split('').map(char => char.toUpperCase());
    let ciphertext = [];

    for (let char of plaintextArray) {
        if (isAlpha(char)) {
            const substitute = keyAlphabet[alphabet.indexOf(char)];
            ciphertext.push(substitute);
        } else {
            ciphertext.push(char);
        }
    }
    
    return ciphertext.join('')
}

function runRouteCipher() {
    const plaintext = document.getElementById('routeCipher-input').value.trim();
    const columns = parseInt(document.getElementById('routeCipher-columns').value);
    const key = document.getElementById('routeCipher-key').value.trim();

    document.getElementById('routeCipher-output').value = routeCipher(plaintext, columns, key);
}

function runSubstitutionCipher() {
    const plaintext = document.getElementById('subCipher-input').value.trim();
    const key = document.getElementById('subCipher-key').value.trim();

    document.getElementById('subCipher-output').value = substitutionCipher(plaintext, key);
}