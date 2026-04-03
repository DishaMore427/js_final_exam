function BookFound(status) {
  return new Promise((resolve, reject) => {
    if (status) {
      resolve("Book found");
    } else {
      reject("Book not found");
    }
  });
}
BookFound(false)
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });
