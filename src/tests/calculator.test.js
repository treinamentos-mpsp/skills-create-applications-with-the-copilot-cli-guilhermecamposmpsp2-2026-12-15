const {
  addition, subtraction, multiplication, division, modulo, exponentiation, squareRoot,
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
  test.each([[10, 3, 1], [-10, 3, -1], [5.5, 2, 1.5], [0, 3, 0]])(
    '%s %% %s = %s', (a, b, expected) => expect(modulo(a, b)).toBe(expected));
  test.each([0, -0])('divisor %s lança erro', b =>
    expect(() => modulo(1, b)).toThrow('Módulo por zero'));
  test.each([NaN, Infinity, -Infinity])('entrada não finita lança erro', value => {
    expect(() => modulo(value, 2)).toThrow('números finitos');
    expect(() => modulo(2, value)).toThrow('números finitos');
  });
});

describe('exponentiation', () => {
  test.each([[2, 3, 8], [2, -2, 0.25], [-2, 3, -8], [9, 0.5, 3], [0, 0, 1]])(
    '%s ^ %s = %s', (a, b, expected) => expect(exponentiation(a, b)).toBe(expected));
  test('zero elevado a expoente negativo lança erro', () =>
    expect(() => exponentiation(0, -1)).toThrow('expoente negativo'));
  test('base negativa e expoente fracionário lançam erro', () =>
    expect(() => exponentiation(-1, 0.5)).toThrow('expoente não inteiro'));
  test('resultado não finito lança erro', () =>
    expect(() => exponentiation(10, 1000)).toThrow('não é finito'));
  test.each([NaN, Infinity, -Infinity])('entrada não finita lança erro', value => {
    expect(() => exponentiation(value, 2)).toThrow('números finitos');
    expect(() => exponentiation(2, value)).toThrow('números finitos');
  });
});

describe('squareRoot', () => {
  test.each([[9, 3], [0, 0], [0.25, 0.5]])(
    'raiz de %s = %s', (a, expected) => expect(squareRoot(a)).toBe(expected));
  test('número negativo lança erro', () =>
    expect(() => squareRoot(-1)).toThrow('número negativo'));
  test.each([NaN, Infinity, -Infinity])('entrada não finita lança erro', value =>
    expect(() => squareRoot(value)).toThrow('número finito'));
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
    [['mod', '10', '3'], '1'],
    [['%', '10', '3'], '1'],
    [['pow', '2', '3'], '8'],
    [['^', '2', '3'], '8'],
    [['sqrt', '9'], '3'],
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

  test.each([
    [['mod', '1', '0'], 'Módulo por zero'],
    [['pow', '0', '-1'], 'expoente negativo'],
    [['pow', '-1', '0.5'], 'expoente não inteiro'],
    [['pow', '10', '1000'], 'não é finito'],
    [['sqrt', '-1'], 'número negativo'],
    [['sqrt', 'Infinity'], 'número finito'],
  ])('%j retorna erro', (args, message) => {
    const r = run(...args);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain(message);
  });
  test.each([['sqrt'], ['sqrt', '9', '2'], ['mod', '1'], ['pow', '2']])(
    '%j requer a quantidade correta de argumentos', (...args) =>
      expect(run(...args).status).toBe(1));
  test('raiz com entrada inválida', () => expect(run('sqrt', 'abc').status).toBe(1));
  test('operação inválida', () => expect(run('unknown', '2', '3').status).toBe(1));
  test('número inválido', () => expect(run('add', 'a', '1').status).toBe(1));
  test('argumentos demais', () => expect(run('mul', '-1', '-1', '-1').status).toBe(1));
  test('sem argumentos', () => expect(run().status).toBe(1));
});
