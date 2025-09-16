const readline = require("readline-sync");
let playerName = "";

console.log("Welcome to the Adventure Game");
console.log("Prepare yourself for an epic journey!");
playerName = readline.question("What is your name, adventurer? ");
console.log(`Welcome, ${playerName}! Your adventure begins now.`);

let playerHealth = 100;
let playerGold = 20;
let currentLocation = "village";
let gameRunning = true;
let playerInventory = [];

console.log("Starting Stats:");
console.log(`Health: ${playerHealth}`);
console.log(`Gold: ${playerGold}`);
console.log(`Location: ${currentLocation}`);
console.log(`Inventory: ${playerInventory.length === 0 ? "Empty" : playerInventory.join(", ")}`);
