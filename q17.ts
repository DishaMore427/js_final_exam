abstract class Person {
  abstract getDetails(): void;
  abstract getRole(): void;
}
class Librarian extends Person {
  getDetails(): void {
    console.log("Librarian getDetails");
  }
  getRole(): void {
    console.log("Librarian getRole");
  }
}
class Reader extends Person {
  getDetails(): void {
    console.log("reader getDetails");
  }
  getRole(): void {
    console.log("reader getRole");
  }
}
const l1 = new Librarian();
l1.getDetails();
l1.getRole();
const r = new Reader();
r.getDetails();
r.getRole();
