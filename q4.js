class Book {
  title = "AVBC";
  author = "zdhk";
  price = 30000;
  displayInfo() {
    console.log(this.title + " " + this.author + " " + this.price);
  }
}
const b = new Book();
b.displayInfo();
