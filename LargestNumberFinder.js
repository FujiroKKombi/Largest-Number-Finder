function largestOfAll (arrayOfArrays) {
  let arrayOfLargestNum = [];
  for (subArrays of arrayOfArrays) {
    let largestNum = subArrays[0];
    for (num of subArrays) {
      if (num > largestNum) {
        largestNum = num;
      }
    }
    arrayOfLargestNum.push(largestNum);
  }
  return arrayOfLargestNum;
}