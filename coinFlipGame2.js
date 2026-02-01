const coinFlip = Math.floor(Math.random() * 2); // 0 or 1
const choice = prompt('Choose "Heads" or "Tails":');

if (!choice) {
  alert("No choice entered.");
} else {
  const user = choice.trim().toLowerCase();
  const isHeads = coinFlip === 0; // Boolean result
  const result = isHeads ? "heads" : "tails";

  if (result === "heads" && user === "heads") {
    alert("The flip was heads and you chose heads...you win!");
  } else if (result === "heads" && user === "tails") {
    alert("The flip was heads but you chose tails...you lose!");
  } else if (result === "tails" && user === "heads") {
    alert("The flip was tails but you chose heads...you lose!");
  } else if (result === "tails" && user === "tails") {
    alert("The flip was tails and you chose tails...you win!");
  } else {
    alert('Please enter exactly "Heads" or "Tails".');
  }
}
