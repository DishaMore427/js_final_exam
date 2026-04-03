export const pi = 3.14;
export function add(a, b) {
  return a + b;
}
export class Emp {
  id;
  name;
  constructor(id, name) {
    this.id = id;
    this.name = name;
  }
  displayInfo() {
    console.log(this.id + " " + this.name);
  }
}
