let buffer = "0"; // tampilan layar
const screen = document.querySelector('.screen');

function buttonClick(value) {
    if (isNaN(value)) {
        handleSymbol(value);
    } else {
        handleNumber(value);
    }
    screen.innerText = buffer;
}

function handleSymbol(symbol) {
    switch (symbol) {
        case 'C':
            buffer = "0";
            break;
        case '=':
            try {
                // ganti simbol jadi operator JS
                buffer = eval(buffer.replace(/×/g, '*').replace(/÷/g, '/')).toString();
            } catch {
                buffer = "Error";
            }
            break;
        case '←':
            if (buffer.length === 1) {
                buffer = "0";
            } else {
                buffer = buffer.substring(0, buffer.length - 1);
            }
            break;
        case '+':
        case '-':
        case '×':
        case '÷':
            handleMath(symbol);
            break;
    }
}

function handleMath(symbol) {
    // kalau masih "0", jangan tambahkan operator
    if (buffer === "0") return;

    // kalau terakhir sudah operator, ganti operator terakhir
    if (isNaN(buffer[buffer.length - 1])) {
        buffer = buffer.slice(0, -1) + symbol;
    } else {
        buffer += symbol;
    }
}

function handleNumber(numberString) {
    if (buffer === "0") {
        buffer = numberString;
    } else {
        buffer += numberString;
    }
}

function init() {
    document
        .querySelector('.calc-buttons')
        .addEventListener('click', function (event) {
            buttonClick(event.target.innerText);
        });
}

init();
