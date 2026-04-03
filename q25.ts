abstract class Institute1 {
  abstract getInstitute(): void;
}
interface Management1 extends Institute1 {
  addstudent(): void;
  removeStudent(): void;
}
class School1 implements Management1 {
  addstudent(): void {
    console.log("Addstudent meth");
  }
  removeStudent(): void {
    console.log("removestudentmeth");
  }
  getInstitute(): void {
    console.log("getInstitute meth");
  }
}
const sc = new School1();
sc.addstudent();
sc.removeStudent();
sc.getInstitute();
