class Emp {
  id = 90;
  name = "Disha";
  salary = 90000;
  address = "kuh";
  displayInfo() {
    console.log(
      this.id + " " + this.name + " " + this.salary + " " + this.address,
    );
  }
}
const e1 = new Emp();
e1.displayInfo();
