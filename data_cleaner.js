function cleanData(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== null && arr[i] !== undefined && arr[i] !== '') {
      result.push(arr[i].trim().toLowerCase());
    }
  }
  return result;
}

