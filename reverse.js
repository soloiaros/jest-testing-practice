export function reverseString (input) {
  let reversed = '';
  for (let i = input.length - 1; i >= 0; i--) {
    reversed += input.at(i);
  };
  return reversed;
}