// Create colorful rain
function createRain() {
    const rainContainer = document.getElementById('rain');
    const colors = ['#0ff', '#f0f', '#0f0', '#ff0', '#f80'];
    
    for (let i = 0; i < 100; i++) {
        const drop = document.createElement('div');
        drop.classList.add('drop');
        drop.style.left = Math.random() * 100 + 'vw';
        drop.style.top = Math.random() * -100 + 'px';
        drop.style.animationDuration = (Math.random() * 2 + 1) + 's';
        drop.style.animationDelay = Math.random() * 5 + 's';
        drop.style.setProperty('--color', colors[Math.floor(Math.random() * colors.length)]);
        rainContainer.appendChild(drop);
    }
}

// Calculator logic
document.addEventListener('DOMContentLoaded', () => {
    createRain();
    
    const display = document.getElementById('display');
    let currentInput = '0';
    let previousInput = '';
    let operation = null;
    let resetInput = false;

    // Update display
    function updateDisplay() {
        display.textContent = currentInput;
    }

    // Handle number input
    function inputNumber(number) {
        if (currentInput === '0' || resetInput) {
            currentInput = number;
            resetInput = false;
        } else {
            currentInput += number;
        }
        updateDisplay();
    }

    // Handle decimal point
    function inputDecimal() {
        if (resetInput) {
            currentInput = '0.';
            resetInput = false;
        } else if (!currentInput.includes('.')) {
            currentInput += '.';
        }
        updateDisplay();
    }

    // Handle operations
    function handleOperation(op) {
        if (operation && !resetInput) {
            calculate();
        }
        previousInput = currentInput;
        operation = op;
        resetInput = true;
    }

    // Calculate result
    function calculate() {
        let result;
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);

        if (isNaN(prev)) return;

        switch (operation) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                result = prev / current;
                break;
            case '%':
                result = prev % current;
                break;
            default:
                return;
        }

        currentInput = result.toString();
        operation = null;
        resetInput = true;
        updateDisplay();
    }

    // Clear calculator
    function clearAll() {
        currentInput = '0';
        previousInput = '';
        operation = null;
        updateDisplay();
    }

    // Toggle sign
    function toggleSign() {
        currentInput = (parseFloat(currentInput) * -1).toString();
        updateDisplay();
    }

    // Button click handler
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', () => {
            const value = button.getAttribute('data-value');
            
            if (!isNaN(value) || value === '.') {
                if (value === '.') {
                    inputDecimal();
                } else {
                    inputNumber(value);
                }
            } else {
                switch (value) {
                    case 'C':
                        clearAll();
                        break;
                    case '±':
                        toggleSign();
                        break;
                    case '=':
                        calculate();
                        break;
                    default:
                        handleOperation(value);
                }
            }
        });
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (/[0-9]/.test(e.key)) {
            inputNumber(e.key);
        } else if (e.key === '.') {
            inputDecimal();
        } else if (e.key === 'Escape') {
            clearAll();
        } else if (e.key === 'Enter' || e.key === '=') {
            calculate();
        } else if (['+', '-', '*', '/', '%'].includes(e.key)) {
            handleOperation(e.key);
        } else if (e.key === '_') {
            toggleSign();
        }
    });
});