// random number between 0 and 1
const coinFlip = Math.random();
const choice = prompt('Choose "Heads" or "Tails":');

if (!choice) {
  alert("No choice entered.");
} else {
  const user = choice.trim().toLowerCase();
  const result = coinFlip < 0.5 ? "heads" : "tails";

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

