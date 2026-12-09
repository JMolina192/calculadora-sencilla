'use strict';

function calcular(a, b, operacion) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) throw new Error('Ingresa números válidos.');
  let resultado;
  switch (operacion) {
    case '+': resultado = a + b; break;
    case '-': resultado = a - b; break;
    case '*': resultado = a * b; break;
    case '/':
      if (b === 0) throw new Error('No se puede dividir entre cero.');
      resultado = a / b; break;
    default: throw new Error('Operación no válida.');
  }
  if (!Number.isFinite(resultado)) throw new Error('Resultado fuera de rango.');
  return resultado;
}

if (typeof document !== 'undefined') {
  const form = document.querySelector('#calculator');
  const output = document.querySelector('#result');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    try {
      const resultado = calcular(form.querySelector('#a').valueAsNumber, form.querySelector('#b').valueAsNumber, form.querySelector('#operation').value);
      output.textContent = `Resultado: ${Number(resultado.toPrecision(15))}`;
    } catch (error) {
      output.textContent = error.message;
    }
  });
  form.addEventListener('reset', () => { output.textContent = 'Resultado: —'; });
}
if (typeof module !== 'undefined') module.exports = calcular;
