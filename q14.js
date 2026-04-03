class Book {
  title = "dkj";
  author = "dj ";
  price = 9000;
  publisher = "cksj";
  displayInfo() {
    console.log(
      this.title + " " + this.author + " " + this.price + " " + this.publisher,
    );
  }
}
const b = new Book();
b.displayInfo();
