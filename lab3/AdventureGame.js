
const readline = require('readline-sync');

console.log("Welcome to the Adventure Game");

console.log("Prepare yourself for an epic journey!");

let playerName = "";
let playerHealth = 100;
let playerGold = 20;
let currentLocation = "village";
let gameRunning = true;
let inventory = [];




console.log("=================================");
console.log("       The Dragon's Quest        ");
console.log("=================================");
console.log("\nYour quest: Defeat the dragon in the mountains!");

playerName = readline.question("\nWhat is your name, brave adventurer? ");
console.log("\nWelcome, " + playerName + "!");
console.log("You start with " + playerGold + " gold.");

let weaponDamage = 0;
console.log("Current weapon damage: " + weaponDamage);
console.log("When you buy a sword, weapon damage will increase to 10!");

let monsterDefense = 5;
console.log ("Monster defense is: " + monsterDefense);
console.log("Monsters can withstand some damage in combat!");

let healingPotionValue = 30;
console.log("Healing potion value: " + healingPotionValue);
console.log("A potion will restore 30 health!");
