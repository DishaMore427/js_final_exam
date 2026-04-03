abstract class LibrarySystem {
  abstract getLibraryType(): void;
}
class Abc extends LibrarySystem {
  getLibraryType(): void {
    console.log("Abtract meth with Abc class");
  }
}
const a = new Abc();
a.getLibraryType();
