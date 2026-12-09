const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let Expression = '';

function newdisplay() {
    display.value = Expression || '0';
}

function appendvalue(value) {
    const operator = ['+', '-', '*', '/', '%', '**'];
     const lastchar = Expression.slice(-1);

// prevent starting an operator(execpt minus)
if (Expression === '' && operator.includes(value) && value !== '-') {
    return;
}

if (operator.includes(lastchar) && operator.includes(value)) {
    Expression = Expression.slice(0, -1) + value;
    newdisplay();
    return;
}

Expression += value;
newdisplay();
}

function cleardisplay() {
    Expression = '';
    newdisplay();
}

function deletelast() {
    Expression = Expression.slice(0,-1);
    newdisplay();
}

function result() {
    if (!Expression) return;
    try {
        const conv = Expression.replace(/[\+\-\*\/%]+$/, '');
       
const result = new Function(`return ${conv}`)();

if (!isFinite(result)) {
    throw new Error ('Math error');
}

Expression = String( Math.round(result * (10 ** 10)) / (10 ** 10));
newdisplay();
    } catch (error) {
        display.value = 'error';
        Expression = '';
    }
}

