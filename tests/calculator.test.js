import { calculator } from '../calculator';

describe("Calculator's functions", () => {

  it('Object is defined', () => {
    expect(calculator).toBeDefined();
  });

  it('Addition is defined', () => {
    expect(calculator.add).toBeDefined();
  });

  it('Addition all positive', () => {
    const n1 = 2;
    const n2 = 3;
    expect(calculator.add(n1, n2)).toBe(n1 + n2);
  });

  it('Addition positive and negative', () => {
    const n1 = 2;
    const n2 = -3;
    expect(calculator.add(n1, n2)).toBe(n1 + n2);
  });

  it('Addition zeros', () => {
    const n1 = 0;
    const n2 = 0;
    expect(calculator.add(n1, n2)).toBe(n1 + n2);
  });

  it('Substraction is defined', () => {
    expect(calculator.substract).toBeDefined();
  });

  it('Substraction positive', () => {
    const n1 = 10;
    const n2 = 4;
    expect(calculator.substract(n1, n2)).toBe(n1 - n2);
  });

  it('Substraction negative', () => {
    const n1 = 10;
    const n2 = -4;
    expect(calculator.substract(n1, n2)).toBe(n1 - n2);
  });
  
  it('Multiplication is defined', () => {
    expect(calculator.multiply).toBeDefined();
  });
  
  it('Multiplication both positive', () => {
    const n1 = 2;
    const n2 = 7;
    expect(calculator.multiply(n1, n2)).toBe(n1 * n2);
  });
  
  it('Multiplication one negative', () => {
    const n1 = 2;
    const n2 = -7;
    expect(calculator.multiply(n1, n2)).toBe(n1 * n2);
  });
  
  it('Multiplication both negative', () => {
    const n1 = 2;
    const n2 = -7;
    expect(calculator.multiply(n1, n2)).toBe(n1 * n2);
  });
  
  it('Division is defined', () => {
    expect(calculator.divide).toBeDefined();
  });
  
  it('Division both positive integers', () => {
    const n1 = 20;
    const n2 = 4;
    expect(calculator.divide(n1, n2)).toBeCloseTo(n1 / n2);
  });
  
  it('Division both negative integers', () => {
    const n1 = -20;
    const n2 = -4;
    expect(calculator.divide(n1, n2)).toBeCloseTo(n1 / n2);
  });
  
  it('Division positive & negative integers', () => {
    const n1 = 20;
    const n2 = -4;
    expect(calculator.divide(n1, n2)).toBeCloseTo(n1 / n2);
  });
  
  it('Division positive floats', () => {
    const n1 = 0.3;
    const n2 = 0.1;
    expect(calculator.divide(n1, n2)).toBeCloseTo(n1 / n2);
  });
  
})