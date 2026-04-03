function getBookInfo<T>(info: T): T {
  return info;
}
console.log(getBookInfo<string>("ABCD"));
console.log(getBookInfo<number>(987));
console.log(getBookInfo<boolean>(true));
