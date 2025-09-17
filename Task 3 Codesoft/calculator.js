const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const clearBtn = document.getElementById('clear');
const equalsBtn = document.getElementById('equals');

let currentInput = '';


function lastCharIsOperator(input) {
  return ['+', '-', '*', '/'].includes(input.slice(-1));
}


function updateDisplay(value) {
  display.value = value;
  display.classList.remove('animate');
  void display.offsetWidth; 
  display.classList.add('animate');
}


buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.getAttribute('data-value');

    
    if (value === '.' && currentInput.slice(-1) === '.') return;

    
    if (['+', '-', '*', '/'].includes(value) && lastCharIsOperator(currentInput)) return;

    if (value) {
      currentInput += value;
      updateDisplay(currentInput);
    }
  });
});


clearBtn.addEventListener('click', () => {
  currentInput = '';
  updateDisplay(currentInput);
});


equalsBtn.addEventListener('click', () => {
  try {
    currentInput = eval(currentInput).toString();
    updateDisplay(currentInput);
  } catch {
    currentInput = '';
    updateDisplay('Error');
  }
});


document.addEventListener('keydown', (e) => {
  const allowedKeys = '0123456789+-*/.';

  if (allowedKeys.includes(e.key)) {
    if (e.key === '.' && currentInput.slice(-1) === '.') return;
    if (['+', '-', '*', '/'].includes(e.key) && lastCharIsOperator(currentInput)) return;

    currentInput += e.key;
    updateDisplay(currentInput);

  } else if (e.key === 'Enter') {
    try {
      currentInput = eval(currentInput).toString();
      updateDisplay(currentInput);
    } catch {
      currentInput = '';
      updateDisplay('Error');
    }

  } else if (e.key === 'Backspace') {
    currentInput = currentInput.slice(0, -1);
    updateDisplay(currentInput);

  } else if (e.key.toLowerCase() === 'c') {
    currentInput = '';
    updateDisplay(currentInput);
  }
});
