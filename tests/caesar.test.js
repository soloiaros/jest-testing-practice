import { caesarCipher } from '../caesar';

describe("Caesar cipher function's work", () => {

  it('Function defined', () => {
    expect(caesarCipher).toBeDefined();
  });

  it('Cipher works - ex.1', () => {
    const input = 'abc';
    const factor = 3;
    expect(caesarCipher(input, factor)).toBe('def');
  });

  it('Cipher works - ex.2', () => {
    const input = 'uvw';
    const factor = 3;
    expect(caesarCipher(input, factor)).toBe('xyz');
  });

  it('Cipher works - ex.3', () => {
    const input = 'abcdef';
    const factor = 2;
    expect(caesarCipher(input, factor)).toBe('cdefgh');
  });

  it('Cipher wraps - ex.1', () => {
    const input = 'xyz';
    const factor = 3;
    expect(caesarCipher(input, factor)).toBe('abc');
  });

  it('Cipher wraps - ex.2', () => {
    const input = 'uvwxyz';
    const factor = 3;
    expect(caesarCipher(input, factor)).toBe('xyzabc');
  });

  it('Cipher wraps - ex.3', () => {
    const input = 'abc';
    const factor = 26;
    expect(caesarCipher(input, factor)).toBe('abc');
  });

  it('Case preserved - ex.1', () => {
    const input = 'ABC';
    const factor = 3;
    expect(caesarCipher(input, factor)).toBe('DEF');
  });

  it('Case preserved - ex.2', () => {
    const input = 'HeLLo';
    const factor = 3;
    expect(caesarCipher(input, factor)).toBe('KhOOr');
  });

  it('Punctuation preserved - ex.1', () => {
    const input = 'Hello, World.';
    const factor = 3;
    expect(caesarCipher(input, factor)).toBe('Khoor, Zruog.');
  });

  it('Punctuation preserved - ex.2', () => {
    const input = '!!!.,%%7***';
    const factor = 3;
    expect(caesarCipher(input, factor)).toBe('!!!.,%%7***');
  });

})