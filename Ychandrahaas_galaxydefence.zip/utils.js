function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
      sum += arr[i];
    }
    return sum;
  }
  function averageArray(arr) {
    if (arr.length === 0) return 0;
    return sumArray(arr) / arr.length;
  }
  function medianArray(arr) {
    const sorted = copyArray(arr);
    bubbleSort(sorted);
    const mid = Math.floor(sorted.length / 2);
    if (sorted.length % 2 === 0) {
      return (sorted[mid - 1] + sorted[mid]) / 2;
    } else {
      return sorted[mid];
    }
  }
  function modeArray(arr) {
    const frequency = {};
    let maxFreq = 0;
    let mode = null;
    for (let i = 0; i < arr.length; i++) {
      const val = arr[i];
      frequency[val] = (frequency[val] || 0) + 1;
      if (frequency[val] > maxFreq) {
        maxFreq = frequency[val];
        mode = val;
      }
    }
    return mode;
  }
  function standardDeviation(arr) {
    const mean = averageArray(arr);
    let sumSq = 0;
    for (let i = 0; i < arr.length; i++) {
      sumSq += Math.pow(arr[i] - mean, 2);
    }
    return Math.sqrt(sumSq / arr.length);
  }
  function copyArray(arr) {
    const newArr = [];
    for (let i = 0; i < arr.length; i++) {
      newArr.push(arr[i]);
    }
    return newArr;
  }
  function bubbleSort(arr) {
    const len = arr.length;
    for (let i = 0; i < len - 1; i++) {
      for (let j = 0; j < len - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          const temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
        }
      }
    }
  }
  module.exports = {
    getRandomInt,
    sumArray,
    averageArray,
    medianArray,
    modeArray,
    standardDeviation,
    copyArray,
    bubbleSort};