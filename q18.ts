interface Borrowable {
  borrowBook(): void;
}
class Reader1 implements Borrowable {
  borrowBook(): void {
    console.log("Reader implemented Borrowable");
  }
}
const r1 = new Reader1();
r1.borrowBook();
