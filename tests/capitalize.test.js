import { capitalize } from '../capitalize'

describe('Capitalizing', () => {

  it('Make first letter big - ex.1', () => {
    const testedString = 'lowercase text';
    expect(capitalize(testedString)).toBe('Lowercase text');
  });

  it('Make first letter big - ex.2', () => {
    const testedString = 'another lowercase text';
    expect(capitalize(testedString)).toBe('Another lowercase text');
  });

  it('Uppercase passed', () => {
    const testedString = 'UPPERCASE TEXT';
    expect(capitalize(testedString)).toBe('UPPERCASE TEXT');
  });

  it('Empty string passed', () => {
    const testedString = '';
    expect(capitalize(testedString)).toBe('');
  });

})