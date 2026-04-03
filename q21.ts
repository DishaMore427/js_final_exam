interface Management {
  addBook(): void;
  removeBook(): void;
}
class xya implements Management {
  addBook(): void {
    console.log("AddBook meth");
  }
  removeBook(): void {
    console.log("removeBook meth");
  }
}
const x = new xya();
x.addBook();
x.removeBook();
