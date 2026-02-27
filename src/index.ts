function calculateSquare(num) {
  return num * num;
}
console.log(calculateSquare(5));

function isEven(num) {
  return num % 2 === 0;
}
console.log(isEven(4));
console.log(isEven(7));

function greetUser(name, title) {
  if (title) {
    return "Hello, " + title + " " + name + "!";
  } else {
    return "Hello, " + name + "!";
  }
}
console.log(greetUser("Kausar"));
console.log(greetUser("humera"));

function addNumbers(a, b) {
  return a + b;
}
console.log(addNumbers(12, 15));

function printPoint(point) {
  console.log("X: " + point.x + ", Y: " + point.y);
}
var p1 = { x: 10, y: 20 };
printPoint(p1);

function formatValue(value) {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(Math.round(value));
  }
}
formatValue("Humera");
formatValue(12);

function move(direction) {
  console.log("Moving " + direction);
}
move("up");
move("left");

function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

console.log("Addition:", add(5, 3));
console.log("Multiplication:", multiply(5, 3));
