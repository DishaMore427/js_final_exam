const bookprice = [875, 9875, 98759];
const highPrice = bookprice.filter((bookprice) => {
  return bookprice > 9000;
});
console.log(highPrice);
