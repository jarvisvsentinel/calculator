let display = document.getElementById('display');
let currentInput = '';
let lastResult = null;

function updateDisplay() {
    display.textContent = currentInput || '0';
}

function appendNumber(num) {
    if (lastResult !== null && !currentInput.includes('**') && !['+','-','*','/'].some(op => currentInput.includes(op))) {
        currentInput = '';
        lastResult = null;
    }
    currentInput += num;
    updateDisplay();
}

function appendOperator(op) {
    if (currentInput === '' && lastResult !== null) {
        currentInput = lastResult + op;
    } else if (currentInput !== '') {
        const lastChar = currentInput.slice(-1);
        if (['+','-','*','/'].includes(lastChar) || currentInput.endsWith('**')) {
            currentInput = currentInput.slice(0, -1) + op;
        } else {
            currentInput += op;
        }
    }
    lastResult = null;
    updateDisplay();
}

function clearDisplay() {
    currentInput = '';
    lastResult = null;
    updateDisplay();
}

function deleteLast() {
    if (currentInput.endsWith('**')) {
        currentInput = currentInput.slice(0, -2);
    } else {
        currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
}

function squareRoot() {
    try {
        if (currentInput === '' && lastResult !== null) {
            currentInput = lastResult.toString();
        }
        const result = Math.sqrt(eval(currentInput));
        if (isNaN(result) || !isFinite(result)) {
            display.textContent = 'Error';
            currentInput = '';
            lastResult = null;
        } else {
            display.textContent = result;
            lastResult = result.toString();
            currentInput = '';
        }
    } catch (error) {
        display.textContent = 'Error';
        currentInput = '';
        lastResult = null;
    }
}

function calculate() {
    try {
        const result = eval(currentInput);
        if (isNaN(result) || !isFinite(result)) {
            display.textContent = 'Error';
            currentInput = '';
            lastResult = null;
        } else {
            display.textContent = result;
            lastResult = result.toString();
            currentInput = '';
        }
    } catch (error) {
        display.textContent = 'Error';
        currentInput = '';
        lastResult = null;
    }
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
    if (e.key === '.') appendNumber('.');
    if (e.key === '+') appendOperator('+');
    if (e.key === '-') appendOperator('-');
    if (e.key === '*') appendOperator('*');
    if (e.key === '/') appendOperator('/');
    if (e.key === 'Enter') calculate();
    if (e.key === 'Escape') clearDisplay();
    if (e.key === 'Backspace') deleteLast();
});
