function deepClone(data) {
  if (Array.isArray(data)) {
    let arrayCopy = [...data];
    return arrayCopy;
  } else {
    let objCopy = { ...data };
    return objCopy;
  }
}
