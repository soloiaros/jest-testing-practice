export function analyzeArray (inputArray) {
  return {
    average: findAverage(inputArray),
    min: findMin(inputArray),
    max: findMax(inputArray),
    length: findLength(inputArray),
  }
}

function findMin (inputArray) {
  let min = Number.MAX_SAFE_INTEGER;
  for (let n of inputArray) {
    if (n < min) {
      min = n;
    }
  }
  return min;
}

function findMax (inputArray) {
  let max = Number.MIN_SAFE_INTEGER;
  for (let n of inputArray) {
    if (n > max) {
      max = n;
    }
  }
  return max;
}

function findAverage (inputArray) {
  const sum = inputArray.reduce((cur, prev) => cur + prev, 0);
  return sum / inputArray.length;
}

function findLength (inputArray) {
  return inputArray.length;
}