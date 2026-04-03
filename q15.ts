class Book1 {
  bookID: number;
  bookname: string;
  constructor(bookID: number, bookname: string) {
    this.bookID = bookID;
    this.bookname = bookname;
  }
}
class Library {
  static totalBook: number = 0;
  bookList: Book1[] = [];
  addBook(b: Book1): void {
    Library.totalBook++;
    this.bookList.push(b);
  }
  removeBook(id: number): void {
    Library.totalBook--;
    this.bookList = this.bookList.filter((r) => r.id != id);
  }
  showBook(): void {
    console.log(this.bookList);
  }
}
const bo = new Book1(2, "akuh");
const b2 = new Book1(2, "akuh");
const b3 = new Book1(2, "akuh");

const l = new Library();
l.addBook(bo);
l.addBook(b2);

l.addBook(b3);
