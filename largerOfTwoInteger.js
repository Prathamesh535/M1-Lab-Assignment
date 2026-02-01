const a = parseInt(prompt("Enter the first integer:"), 10);
const b = parseInt(prompt("Enter the second integer:"), 10);

if (Number.isNaN(a) || Number.isNaN(b)) {
  document.write("Please refresh and enter valid integers.");
} else if (a > b) {
  document.write(`The larger number is ${a}.`);
} else if (b > a) {
  document.write(`The larger number is ${b}.`);
} else {
  document.write(`Both numbers are equal: ${a}.`);
}
