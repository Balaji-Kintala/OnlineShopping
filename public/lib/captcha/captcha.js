var fonts = ["Arial", "Verdana", "Helvetica", "Comic Sans MS", "Impact", "Courier New", "Georgia"];
var colors = ["red", "green", "blue", "purple", "orange", "brown", "teal","pink","marron","olive","indigo"];

var randomNumber = () => {
    return Math.floor(Math.random() * 10);
}

var randomChar = (type) => {
    var min, max;
    if (type === 'L') {
        min = 97; 
        max = 122;
    } else {
        min = 65; 
        max = 90;
    }
    var randomAscii = Math.floor(Math.random() * (max - min + 1)) + min;
    return String.fromCharCode(randomAscii);
}

var randomSymbol = () => {
    var symbols = ['@', '$', '^', '#'];
    var randomIndex = Math.floor(Math.random() * symbols.length);
    return symbols[randomIndex];
}

var callRandomCaptcha = () => {
    var captchaType = ['U', 'L', 'S', 'N'];
    var randCaptcha = captchaType[Math.floor(Math.random() * captchaType.length)];
    
    switch (randCaptcha) {
        case 'N':
            return randomNumber();
        case 'L':
            return randomChar('L');
        case 'U':
            return randomChar('U');
        case 'S':
            return randomSymbol();
    }
}

var generateCaptcha = (size) => {
    var resultDiv = document.querySelector("#result");
    resultDiv.innerHTML = ""; 

    for (var i = 0; i < size; i++) {
        var char = callRandomCaptcha();
        var span = document.createElement("span");
        
       
        span.style.fontFamily = fonts[Math.floor(Math.random() * fonts.length)];
        span.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        span.textContent = char;
        resultDiv.appendChild(span);
    }
}


