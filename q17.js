"use strict";
class Person {
}
class Librarian extends Person {
    getDetails() {
        console.log("Librarian getDetails");
    }
    getRole() {
        console.log("Librarian getRole");
    }
}
class Reader extends Person {
    getDetails() {
        console.log("reader getDetails");
    }
    getRole() {
        console.log("reader getRole");
    }
}
const l = new Librarian();
l.getDetails();
l.getRole();
const r = new Reader();
r.getDetails();
r.getRole();
