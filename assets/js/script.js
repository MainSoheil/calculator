const randInt=(a,b)=>a+Math.floor(Math.random()*(b+1-a));
let layer = 1, first = true, img1 = 0, img2 = 0, img = 0;
const changeBG = () => {
    if (first) {
        document.body.style.setProperty('--bg1', `url('../img/bg${randInt(1, 18)}.jpg')`);
        first = false;
    }
    document.body.style.setProperty(`--bg${layer}-opacity`, "1");
    do img = randInt(1, 18);
    while (img === img1 || img === img2);
    if (layer === 1) {
        layer = 2;
        img2 = img;
    } else {
        layer = 1;
        img1 = img;
    }
    document.body.style.setProperty(`--bg${layer}-opacity`, "0");
    setTimeout(() =>
        document.body.style.setProperty(`--bg${layer}`, `url('../img/bg${img}.jpg')`
    ), 1500);
};
changeBG();
setInterval(changeBG, 30000);

const expressionInput = document.getElementById('expression');
const resultInput = document.getElementById('result');
const allButtons = document.querySelectorAll('.calc button');
const modeSpan = document.getElementById('mode');
expressionInput.focus();

const signs = new Set(['+', '-', '*', '/', '.']);

let isDegMode = false;

allButtons.forEach(b=>{
    const value = b.innerText;
    switch (value){
        case '=':
            b.addEventListener('click', calculate);
            break;
        case 'Ac':
            b.addEventListener('click', ()=>{
                expressionInput.value = '';
                resultInput.value = '0';
                scrollExp();
            });
            break;
        case '⌫':
            b.addEventListener('click', ()=>{
                expressionInput.value = expressionInput.value.slice(0, -1);
                scrollExp();
            });
            break;
        case 'e':
            b.addEventListener('click', () => {
                expressionInput.value += 'e';
                scrollExp();
            });
            break;
        case 'µ':
            b.addEventListener('click', () => {
                expressionInput.value += 'µ';
                scrollExp();
            });
            break;
        case 'sin':
            b.addEventListener('click', () => {
                expressionInput.value += 'sin(';
                scrollExp();
            });
            break;
        case 'deg':
            b.addEventListener('click', () => {
                modeSpan.innerText = isDegMode ? 'Mode: Normal' : 'Mode: Degrees';
                isDegMode = !isDegMode;
                console.log("Mode :", isDegMode);
            });
            break;
        default:
            if (b.classList.contains('sign'))
                b.addEventListener('click', ()=>{
                    const lastChar = expressionInput.value.slice(-1);
                    if (!signs.has(lastChar))expressionInput.value += value;
                    scrollExp();
                });
            else
                b.addEventListener('click', ()=>{
                    expressionInput.value += value;
                    scrollExp();
                });
            break;
    }
});
function sinDeg(x) {
    return Math.sin(x * Math.PI / 180);
}

function balanceParens(expr) {
    const open = (expr.match(/\(/g) || []).length;
    const close = (expr.match(/\)/g) || []).length;
    return expr + ')'.repeat(Math.max(0, open - close));
}

function calculate() {
    let expr = expressionInput.value.trim();
    if (expr === '') {
        resultInput.value = '';
        return;
    }

    expr = expr.replace(/\be\b/g, 'Math.E');
    expr = expr.replaceAll('µ', '1e-6');
    expr = expr.replace(/sin\(/g, isDegMode ? 'sinDeg(' : 'Math.sin(');
    expr = balanceParens(expr);

    console.log("Exp :", expr);
    try {
        const result = new Function('sinDeg', `return (${expr})`)(sinDeg);
        if (isFinite(result)) {
            resultInput.value = result.toLocaleString();
        } else {
            resultInput.value = 'Error : result is not finite';
        }
    } catch (error) {
        resultInput.value = `Error : ${error}`;
    }
}
const scrollExp = ()=>expressionInput.scrollTop = expressionInput.scrollHeight;
