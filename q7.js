function BookDetails(status) {
  return new Promise((resolve, reject) => {
    if (status) {
      resolve({ bookname: "ydgu", price: 8768, author: "kauehk" });
    } else {
      reject("Error Ocurred");
    }
  });
}
BookDetails(true)
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });
