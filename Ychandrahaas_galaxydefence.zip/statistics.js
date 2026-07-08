function calculateMean(array) {
  let sum = 0;
  for (let i = 0; i < array.length; i++) sum += array[i];
  return sum / array.length;
}
function calculateMedian(array) {
  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      if (array[j] > array[j + 1]) {
        let temp = array[j];
        array[j] = array[j + 1];
        array[j + 1] = temp;
      }
    }
  }
  const mid = Math.floor(array.length / 2);
  if (array.length % 2 === 0) {
    return (array[mid - 1] + array[mid]) / 2;
  } else {
    return array[mid];
  }
}