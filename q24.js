const order = [
  { name: "akdhk", price: 9879, quantity: 8 },
  { name: "kj h", price: 87, quantity: 3 },
  { name: "jk", price: 876, quantity: 2 },
];
const totalSales = order.reduce((tot, order) => {
  return tot + (order.price + order.quantity);
});
console.log(totalSales);
