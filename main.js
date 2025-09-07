let firstOperand = '';
let secondOperand = '';
let operatorButton = null;
let justEvaluated = false;

const resultsScreen = document.querySelector('.results');
const clearButton = document.querySelector('.clear');
const operationsScreen = document.querySelector('.operations');
const numberButtons = document.querySelectorAll('[data-number]');
const buttonContainer = document.querySelector(".button-container2");
const deleteButton = document.querySelector(".delete");

//event listeners
window.addEventListener("keydown", handleKeyboardInput);

deleteButton.addEventListener('click', deleteKey);
clearButton.addEventListener("click", clearNum);

buttonContainer.addEventListener("click", (e) => {
    if (e.target.matches("button")) {

        // NUMBER CLICK
        if (e.target.hasAttribute("data-number")) {
            let numButton = e.target.textContent;

            // If we just evaluated a result, start fresh
            if (justEvaluated) {
                firstOperand = numButton;
                resultsScreen.textContent = firstOperand;
                operationsScreen.textContent = firstOperand;
                secondOperand = '';
                operatorButton = null;
                justEvaluated = false;
                return;
            }

            if (!operatorButton) {
                firstOperand += numButton;
                resultsScreen.textContent = firstOperand;
                operationsScreen.textContent = firstOperand;
            } else {
                secondOperand += numButton;
                resultsScreen.textContent = secondOperand;
            }
        }

        // OPERATOR CLICK
        if (e.target.hasAttribute("data-operator") && e.target.textContent !== '.' && e.target.textContent !== '=') {
            
            if (justEvaluated) {
                clearNum();
            }
            if (firstOperand !== '') {
                if (secondOperand) {
                    evaluate();
                    operationsScreen.textContent = `${firstOperand} ${operatorButton}`;
                }
                operatorButton = e.target.textContent;
    
                if (firstOperand && operatorButton) {
                    operationsScreen.textContent = `${firstOperand} ${operatorButton}`;
                }
                justEvaluated = false; // reset flag when operator clicked
            }
        }

        // EQUALS CLICK
        if (e.target.hasAttribute("data-operator") && e.target.textContent === '=') {
            if (firstOperand && operatorButton && secondOperand) {
                evaluate();
                justEvaluated = true; // mark as just evaluated
            }
        }

        // DECIMAL CLICK
        if (e.target.hasAttribute("data-operator") && e.target.textContent === '.') {
            handleDecimals();
        }
    }
})


// reset
function clearNum() {
    firstOperand = '';
    secondOperand = '';
    operatorButton = null;
    resultsScreen.textContent = "0";
    operationsScreen.textContent = '';
}


// Math functions

function operate(operator, a, b) {
    switch(operator) {
        case '+':
            return a + b;
            break;
        case '-':
            return a - b;
            break;
        case 'x':
            return a * b;
            break;
        case '÷':
            return a / b;
            break;
    }
}

function evaluate() {
    if (!firstOperand || !operatorButton || !secondOperand) return;

    let number1 = parseFloat(firstOperand);
    let number2 = parseFloat(secondOperand);
    let result = operate(operatorButton, number1, number2);
    result = (Number.isInteger(result)) ? result : result.toFixed(2);
    
    resultsScreen.textContent = result;
    operationsScreen.textContent = `${firstOperand} ${operatorButton} ${secondOperand} =`;
    
    firstOperand = result.toString();
    secondOperand = '';
    operatorButton = null;
}

// handle decimals

function handleDecimals() {
    if (firstOperand =='' && !operatorButton) {
        firstOperand = '0.';
        resultsScreen.textContent = `0.`;
    }
    if (firstOperand && operatorButton && secondOperand == '') {
        secondOperand = '0.';
        resultsScreen.textContent = `0.`;
    }
    if (resultsScreen.textContent.includes('.')) return;
    if (operatorButton) {
         secondOperand += '.';
         resultsScreen.textContent = secondOperand;
        }
    else {
        firstOperand += '.';
        resultsScreen.textContent = firstOperand;
    }
    }

    function deleteKey() {
        if (!operatorButton) {
        firstOperand = firstOperand.slice(0, -1);
        resultsScreen.textContent = (firstOperand === '') ? '0' : firstOperand;
        operationsScreen.textContent = firstOperand;
    }
    else if (!secondOperand) {
        operatorButton = '';
        operationsScreen.textContent = `${firstOperand}`;
    }
    else {
        secondOperand = secondOperand.slice(0, -1);
        resultsScreen.textContent = (secondOperand === '') ? '0' : secondOperand;
        operationsScreen.textContent = `${firstOperand} ${operatorButton}`
    }
    }

function numberKey(num) {
    if (justEvaluated) {
        // start a new operation after Enter or =
        firstOperand = num;
        resultsScreen.textContent = firstOperand;
        operationsScreen.textContent = firstOperand;
        secondOperand = '';
        operatorButton = null;
        justEvaluated = false;
        return;
    }

    if (!operatorButton) {
        firstOperand += num;
        resultsScreen.textContent = firstOperand;
        operationsScreen.textContent = firstOperand;
    } else {
        secondOperand += num;
        resultsScreen.textContent = secondOperand;
    }
}

function setOperator(op) {
    if (justEvaluated) clearNum();
    if (firstOperand !== '') {
        if (secondOperand) {
            evaluate();
            operationsScreen.textContent = `${firstOperand} ${operatorButton}`;
        }
        operatorButton = op;
        if (firstOperand && operatorButton) {
            operationsScreen.textContent = `${firstOperand} ${operatorButton}`;
        }
    }
}

    // keyboard support
function handleKeyboardInput(e) {
   if (e.key ==='.') handleDecimals();
   if (e.key === 'Backspace') deleteKey();
   if (e.key >= '0' && e.key <= '9') numberKey(e.key);
   if (e.key === 'Enter') {
        if (firstOperand && operatorButton && secondOperand) {
        evaluate();
        justEvaluated = true;
    }
    }
    if (e.key === 'Escape') clearNum();
    if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/')
        setOperator(convertOperator(e.key));
}

function convertOperator(keyboardOperator) {
    if (keyboardOperator === '/') return '÷';
    if (keyboardOperator === '*') return 'x';
    if (keyboardOperator === '-') return '-';
    if (keyboardOperator === '+') return '+';
}
