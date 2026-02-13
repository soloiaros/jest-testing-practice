import { reverseString } from '../reverse';

describe('Reverse function tests', () => {

  it('Lowercase text - ex.1', () => {
    const testedString = 'text';
    expect(reverseString(testedString)).toBe('txet');
  });

  it('Lowercase text - ex.2', () => {
    const testedString = 'racecar';
    expect(reverseString(testedString)).toBe('racecar');
  });

  it('Preserve case', () => {
    const testedString = 'RAcecar';
    expect(reverseString(testedString)).toBe('racecAR');
  });

  it('Numbers', () => {
    const testedString = '222331';
    expect(reverseString(testedString)).toBe('133222');
  });

  it('Empty string', () => {
    const testedString = '';
    expect(reverseString(testedString)).toBe('');
  });

})