const output = document.getElementById('output');

function clearDisplay() {
    output.value = '';
}

function display(value = '') {
    if (output.value === 'ERR') {
        output.value = '';
    }
    output.value += value;
}

function evaluateExpression() {
    if (output.value === 'ERR' || output.value === '') {
        output.value = '0';
        return;
    }

    // Ubah simbol tampilan kalkulator menjadi operator aritmetika JavaScript sebelum dievaluasi
    const expression = output.value
        .replace(/÷/g, '/')
        .replace(/×/g, '*')
        .replace(/%/g, '/100');

    try {
        const result = eval(expression);
        if (result === undefined || !Number.isFinite(result)) {
            output.value = 'ERR';
            return;
        }
        output.value = result;
    } catch {
        output.value = 'ERR';
    }
}
