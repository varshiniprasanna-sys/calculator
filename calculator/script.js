/*
File 3 — script.js
*/


(function(){
const display = document.getElementById('display');
const keys = document.querySelector('.keys');


let current = ''; // visible expression
let lastResult = null;


function updateDisplay(){
display.textContent = current === '' ? '0' : current;
}


function inputValue(val){
// prevent multiple decimals in a number
const parts = current.split(/([+\-*/])/);
const last = parts[parts.length-1];
if(val === '.' && last.includes('.')) return;


// if last action was equals and user starts number, reset
if(lastResult !== null && /[0-9.]/.test(val) && !/[+\-*/]$/.test(current)){
current = '';
lastResult = null;
}


current += val;
updateDisplay();
}


function clearAll(){ current = ''; lastResult = null; updateDisplay(); }


function backspace(){
if(current.length>0){
current = current.slice(0,-1);
updateDisplay();
}
}


function compute(){
if(current.trim()==='') return;
// sanitize: allow only digits, operators, dot, parentheses
const safe = current.replace(/[^0-9+\-*/(). ]/g, '');
// replace unicode operators if present
const normalized = safe.replace(/÷/g, '/').replace(/×/g, '*');


try{
// Use Function instead of eval for slightly better scoping
const result = Function('return (' + normalized + ')')();
if(typeof result === 'number' && isFinite(result)){
lastResult = result;
current = String(result);
updateDisplay();
} else {
display.textContent = 'Error';
}
} catch (e){
display.textContent = 'Error';
}
}


keys.addEventListener('click', e => {
const btn = e.target.closest('button');
if(!btn) return;


const action = btn.dataset.action;
const value = btn.dataset.value;


if(action === 'clear') clearAll();
else if(action === 'back') backspace();
else if(action === 'equals') compute();
else if(value !== undefined) inputValue(value);
});


// keyboard support
window.addEventListener('keydown', e => {
if(e.key === 'Enter'){ e.preventDefault(); compute(); }
else if(e.key === 'Backspace'){ backspace(); }
else if(e.key === 'Escape'){ clearAll(); }
else if(/[0-9]/.test(e.key)) inputValue(e.key);
else if(e.key === '.') inputValue('.');
else if(e.key === '+') inputValue('+');
else if(e.key === '-') inputValue('-');
else if(e.key === '*' || e.key === 'x' || e.key === 'X') inputValue('*');
else if(e.key === '/') inputValue('/');
});


// initialize
updateDisplay();
})();