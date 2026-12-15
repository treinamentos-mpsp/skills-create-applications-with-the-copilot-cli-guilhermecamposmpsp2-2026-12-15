#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add | +  -> adição
 *   sub | -  -> subtração
 *   mul | x  -> multiplicação
 *   div | /  -> divisão (divisão por zero retorna erro)
 *   mod | %  -> resto da divisão
 *   pow | ^  -> exponenciação
 *   sqrt     -> raiz quadrada
 *
 * Uso: node src/calculator.js <operação> <número1> <número2>
 *      node src/calculator.js sqrt <número>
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

function modulo(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error('Informe números finitos.');
  }
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

function exponentiation(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error('Informe números finitos.');
  }
  if (a === 0 && b < 0) {
    throw new Error('Zero não pode ser elevado a um expoente negativo.');
  }
  if (a < 0 && !Number.isInteger(b)) {
    throw new Error('Base negativa com expoente não inteiro não é permitida.');
  }
  const result = a ** b;
  if (!Number.isFinite(result)) {
    throw new Error('Resultado da exponenciação não é finito.');
  }
  return result;
}

function squareRoot(a) {
  if (!Number.isFinite(a)) {
    throw new Error('Informe um número finito.');
  }
  if (a < 0) {
    throw new Error('Raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(a);
}

const operations = {
  add: addition, '+': addition,
  sub: subtraction, '-': subtraction,
  mul: multiplication, x: multiplication,
  div: division, '/': division,
  mod: modulo, '%': modulo,
  pow: exponentiation, '^': exponentiation,
  sqrt: squareRoot,
};

function main(args) {
  const [op, rawA, rawB] = args;

  if (args.length !== (op === 'sqrt' ? 2 : 3)) {
    console.error('Uso: node src/calculator.js <add|sub|mul|div|mod|pow> <número1> <número2> ou sqrt <número>');
    return 1;
  }

  const operation = operations[op];
  if (!operation) {
    console.error(`Operação inválida: "${op}". Use add, sub, mul, div, mod, pow ou sqrt.`);
    return 1;
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (rawA.trim() === '' || Number.isNaN(a) ||
      (op !== 'sqrt' && (rawB.trim() === '' || Number.isNaN(b)))) {
    console.error('Entrada inválida: informe números válidos.');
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

module.exports = { addition, subtraction, multiplication, division, modulo, exponentiation, squareRoot };
