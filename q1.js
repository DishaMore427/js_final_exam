class InvalidBookPriceException extends Error {
  constructor(message) {
    super(message);
    this.name = "InvalidBookPriceException";
  }
}
function isValid(price) {
  if (price < 0) {
    try {
      throw new InvalidBookPriceException("Price is Negative");
    } catch (error) {
      console.log(error.name + " : " + error.message);
    }
  } else {
    console.log("Price is valid");
  }
}
isValid(-898);
