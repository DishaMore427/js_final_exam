function meth() {
  console.log(book);
}
function meth1() {
  meth();
}
function meth2() {
  try {
    meth1();
  } catch (error) {
    console.log(error.name + " " + error.message);
  }
}
meth2();
