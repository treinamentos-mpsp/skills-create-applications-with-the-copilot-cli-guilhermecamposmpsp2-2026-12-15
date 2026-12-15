const {
  addition, subtraction, multiplication, division,
  modulo, power, squareRoot,
} = require('../calculator');

describe('addition', () => {
  test('2 + 3 = 5', () => expect(addition(2, 3)).toBe(5));
  test('números negativos', () => expect(addition(-2, -3)).toBe(-5));
  test('positivo + negativo', () => expect(addition(5, -8)).toBe(-3));
  test('zero é elemento neutro', () => expect(addition(7, 0)).toBe(7));
  test('decimais', () => expect(addition(0.1, 0.2)).toBeCloseTo(0.3));
  test('números grandes', () => expect(addition(1e15, 1e15)).toBe(2e15));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(subtraction(10, 4)).toBe(6));
  test('resultado negativo', () => expect(subtraction(4, 10)).toBe(-6));
  test('subtrair número negativo', () => expect(subtraction(5, -3)).toBe(8));
  test('subtrair zero', () => expect(subtraction(9, 0)).toBe(9));
  test('número menos ele mesmo', () => expect(subtraction(3.5, 3.5)).toBe(0));
  test('decimais', () => expect(subtraction(0.3, 0.1)).toBeCloseTo(0.2));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(multiplication(45, 2)).toBe(90));
  test('multiplicar por zero', () => expect(multiplication(123, 0)).toBe(0));
  test('multiplicar por um', () => expect(multiplication(7, 1)).toBe(7));
  test('negativo * negativo = positivo', () => expect(multiplication(-1, -1)).toBe(1));
  test('positivo * negativo = negativo', () => expect(multiplication(3, -4)).toBe(-12));
  test('decimais', () => expect(multiplication(0.5, 0.5)).toBeCloseTo(0.25));
  test('três negativos encadeados', () =>
    expect(multiplication(multiplication(-1, -1), -1)).toBe(-1));
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(division(20, 5)).toBe(4));
  test('resultado decimal', () => expect(division(1, 4)).toBe(0.25));
  test('dividir por um', () => expect(division(9, 1)).toBe(9));
  test('zero dividido por número', () => expect(division(0, 5)).toBe(0));
  test('sinais diferentes', () => expect(division(-10, 2)).toBe(-5));
  test('negativo / negativo', () => expect(division(-10, -2)).toBe(5));
  test('1 / 0 lança erro', () =>
    expect(() => division(1, 0)).toThrow('Divisão por zero não é permitida.'));
  test('0 / 0 lança erro', () =>
    expect(() => division(0, 0)).toThrow('Divisão por zero não é permitida.'));
  test('divisão por -0 lança erro', () =>
    expect(() => division(1, -0)).toThrow('Divisão por zero'));
});

describe('modulo', () => {
  test('5 % 2 = 1', () => expect(modulo(5, 2)).toBe(1));
  test('divisão exata retorna 0', () => expect(modulo(10, 5)).toBe(0));
  test('dividendo menor que divisor', () => expect(modulo(2, 5)).toBe(2));
  test('dividendo negativo mantém o sinal', () => expect(modulo(-5, 2)).toBe(-1));
  test('divisor negativo', () => expect(modulo(5, -2)).toBe(1));
  test('decimais', () => expect(modulo(5.5, 2)).toBeCloseTo(1.5));
  test('zero % número', () => expect(modulo(0, 3)).toBe(0));
  test('módulo por zero lança erro', () =>
    expect(() => modulo(5, 0)).toThrow('Módulo por zero não é permitido.'));
  test('0 % 0 lança erro', () =>
    expect(() => modulo(0, 0)).toThrow('Módulo por zero'));
});

describe('power', () => {
  test('2 ^ 3 = 8', () => expect(power(2, 3)).toBe(8));
  test('expoente zero retorna 1', () => expect(power(5, 0)).toBe(1));
  test('0 ^ 0 = 1', () => expect(power(0, 0)).toBe(1));
  test('expoente um', () => expect(power(7, 1)).toBe(7));
  test('base negativa, expoente par', () => expect(power(-2, 2)).toBe(4));
  test('base negativa, expoente ímpar', () => expect(power(-2, 3)).toBe(-8));
  test('expoente negativo', () => expect(power(2, -2)).toBe(0.25));
  test('expoente fracionário (raiz)', () => expect(power(9, 0.5)).toBe(3));
  test('base zero com expoente positivo', () => expect(power(0, 5)).toBe(0));
  test('resultado muito grande é Infinity', () =>
    expect(power(10, 1000)).toBe(Infinity));
});

describe('square root', () => {
  test('√16 = 4', () => expect(squareRoot(16)).toBe(4));
  test('√0 = 0', () => expect(squareRoot(0)).toBe(0));
  test('√1 = 1', () => expect(squareRoot(1)).toBe(1));
  test('raiz não exata', () => expect(squareRoot(2)).toBeCloseTo(1.41421356));
  test('decimal', () => expect(squareRoot(0.25)).toBe(0.5));
  test('número grande', () => expect(squareRoot(1e20)).toBe(1e10));
  test('número negativo lança erro', () =>
    expect(() => squareRoot(-4)).toThrow(
      'Raiz quadrada de número negativo não é permitida.'
    ));
  test('-1 lança erro', () => expect(() => squareRoot(-1)).toThrow());
});

describe('CLI', () => {
  const { spawnSync } = require('child_process');
  const path = require('path');
  const script = path.join(__dirname, '..', 'calculator.js');
  const run = (...args) => spawnSync('node', [script, ...args], { encoding: 'utf8' });

  test.each([
    [['add', '2', '3'], '5'],
    [['sub', '10', '4'], '6'],
    [['mul', '45', '2'], '90'],
    [['div', '20', '5'], '4'],
    [['x', '-1', '-1'], '1'],
  ])('%j imprime %s', (args, expected) => {
    const r = run(...args);
    expect(r.status).toBe(0);
    expect(r.stdout.trim()).toBe(expected);
  });

  test('divisão por zero retorna erro e código 1', () => {
    const r = run('div', '1', '0');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Divisão por zero');
  });

  test('operação inválida', () => expect(run('pow', '2', '3').status).toBe(1));
  test('número inválido', () => expect(run('add', 'a', '1').status).toBe(1));
  test('argumentos demais', () => expect(run('mul', '-1', '-1', '-1').status).toBe(1));
  test('sem argumentos', () => expect(run().status).toBe(1));
});
