const exprEl = document.getElementById('expr');
const resultEl = document.getElementById('result');
const pad = document.querySelector('.pad');

let expression = '';

function render() {
    exprEl.textContent = expression;
    resultEl.textContent = expression === '' ? '0' : expression;
}

function pushValue(val) {
    const last = expression.slice(-1);
    const operators = ['+','-','*','/'];

    if (operators.includes(val)) {
        if (expression === '' && val !== '-') return;
        if (operators.includes(last)) {
            expression = expression.slice(0,-1) + val;
            return render();
        }
    }

    if (val === ',') val = '.';  
    // mindig ponttal tároljuk => számolható

    const token = expression.split(/[-+*/()]/).pop();
    if (val === '.' && token.includes('.')) return;

    expression += val;
    render();
}

function clearAll() {
    expression = '';
    render();
}

function backspace() {
    expression = expression.slice(0, -1);
    render();
}

function safeEval(expr) {
    if (!expr) return '';
    return Function('return ' + expr)();
}

function equals() {
    try {
        const value = safeEval(expression);
        expression = String(value).replace('.', ',');  
        render();
    } catch(e) {
        resultEl.textContent = 'Error';
    }
}

pad.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;

    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === 'clear') return clearAll();
    if (action === 'back') return backspace();
    if (action === 'equals') return equals();
    if (value !== undefined) return pushValue(value);
});

document.addEventListener('keydown', e => {
    if (e.key >= '0' && e.key <= '9') pushValue(e.key);

    if (['+','-','*','/'].includes(e.key)) pushValue(e.key);

    if (e.key === ',' || e.key === '.') pushValue(',');

    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        equals();
    }

    if (e.key === 'Backspace') backspace();

    if (e.key === 'Escape') clearAll();
});

render();
