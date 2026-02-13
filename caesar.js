export function caesarCipher (input, factor) {
  let ciphered = '';
  for (let i of input) {
    ciphered += convertLetter(i, factor);
  }
  return ciphered;
}

function convertLetter(letter, factor) {
  if (detectLetter(letter)) {
    const alphabet = /[A-Z]/.test(letter) 
      ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('') 
      : 'abcdefghigklmnopqrstuvwxyz'.split('');
    return alphabet.at((alphabet.indexOf(letter) + factor) % alphabet.length);
  }
  return letter;
}

function detectLetter(char) {
  return /[a-zA-Z]/.test(char);
}