export function capitalize (input) {
  if (input) {
    const returnValue = `${input.at(0).toUpperCase()}${input.slice(1)}`;
    return returnValue;
  }
  return '';
}