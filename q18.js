"use strict";
class Reader1 {
    borrowBook() {
        console.log("Reader implemented Borrowable");
    }
}
const r1 = new Reader1();
r1.borrowBook();
