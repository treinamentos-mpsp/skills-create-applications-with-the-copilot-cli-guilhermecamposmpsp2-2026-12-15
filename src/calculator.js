#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add | +  -> adição
 *   sub | -  -> subtração
 *   mul | x  -> multiplicação
 *   div | /  -> divisão (divisão por zero retorna erro)
 *
 * Funções disponíveis (ainda não expostas na CLI):
 *   modulo(a, b)         -> resto da divisão (módulo por zero retorna erro)
 *   power(base, exponent) -> potenciação
 *   squareRoot(n)        -> raiz quadrada (número negativo retorna erro)
 *
 * Uso: node src/calculator.js <operação> <número1> <número2>
 * Ex.: node src/calculator.js add 2 3
 */

// Adição
function addition(a, b) {
  return a + b;
}

// Subtração
function subtraction(a, b) {
  return a - b;
}

// Multiplicação
function multiplication(a, b) {
  return a * b;
}

// Divisão: lança erro se o divisor for zero
function division(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

// Módulo: resto da divisão de a por b; lança erro se b for zero
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

// Potenciação: base elevada a exponent
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// Raiz quadrada: lança erro para números negativos
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(n);
}

const operations = {
  add: addition, '+': addition,
  sub: subtraction, '-': subtraction,
  mul: multiplication, x: multiplication,
  div: division, '/': division,
};

function main(args) {
  const [op, rawA, rawB] = args;

  if (args.length !== 3) {
    console.error('Uso: node src/calculator.js <add|sub|mul|div> <número1> <número2>');
    return 1;
  }

  const operation = operations[op];
  if (!operation) {
    console.error(`Operação inválida: "${op}". Use add, sub, mul ou div.`);
    return 1;
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (rawA.trim() === '' || rawB.trim() === '' || Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Entrada inválida: informe dois números válidos.');
    return 1;
  }

  try {
    console.log(operation(a, b));
    return 0;
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = {
  addition, subtraction, multiplication, division,
  modulo, power, squareRoot,
};
