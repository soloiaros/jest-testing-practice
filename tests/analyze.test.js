import { analyzeArray } from '../analyze';

describe("Array analysis function's work", () => {

  it('Function defined', () => {
    expect(analyzeArray).toBeDefined();
  });

  it('Has all properties', () => {
    const result = analyzeArray([1, 2, 3])
    expect(result.average).toBeDefined();
    expect(result.min).toBeDefined();
    expect(result.max).toBeDefined();
    expect(result.length).toBeDefined();
  });

  it('Has correct min - ex.1', () => {
    const result = analyzeArray([1, 2, 3])
    expect(result.min).toBe(1);
  });

  it('Has correct min - ex.2', () => {
    const result = analyzeArray([-10, -25, 0.0055])
    expect(result.min).toBe(-25);
  });

  it('Has correct max - ex.1', () => {
    const result = analyzeArray([1, 2, 3])
    expect(result.max).toBe(3);
  });

  it('Has correct max - ex.2', () => {
    const result = analyzeArray([8000000, 25e9, 31])
    expect(result.max).toBe(25e9);
  });

  it('Has correct average - ex.1', () => {
    const result = analyzeArray([1, 2, 3])
    expect(result.average).toBe(2);
  });

  it('Has correct average - ex.2', () => {
    const result = analyzeArray([10, 25, 55])
    expect(result.average).toBe(30);
  });

  it('Has correct length - ex.1', () => {
    const result = analyzeArray([10, 25, 32, 23, 5, 55])
    expect(result.length).toBe(6);
  });

  it('Has correct length - ex.2', () => {
    const result = analyzeArray([10, 25, 55])
    expect(result.length).toBe(3);
  });

})