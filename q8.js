function BookData(status) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (status) {
        resolve({
          name: "abc",
          description:
            "uahdiuaji  aieo iajef iahefoi jalejk iaefuoi aofej ijafeoi j",
        });
      } else {
        reject("Error occured");
      }
    }, 3000);
  });
}
async function RetirveData() {
  try {
    let data = await BookData(true);
    console.log(data);
  } catch (error) {
    console.log(error.name + " " + error.message);
  }
}
RetirveData();
