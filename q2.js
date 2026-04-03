function validateBookPrice(price) {
  if (price < 0) {
    try {
      throw new Error("Price is < 0");
    } catch (error) {
      console.log(error.name + " " + error.message);
    }
  } else {
    console.log("Price is valid");
  }
}
validateBookPrice(-90);
