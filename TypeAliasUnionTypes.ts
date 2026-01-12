type ID = string | number;
function printId(id: ID) {
  if (typeof id === "string") {
    console.log("ID as string:");
  } else {
    console.log("ID as number:");
  }
}
printId("abc");
printId(123);
