const readline = require('readline-sync');

let playerName = "";
let playerHealth = 100;
let playerGold = 20;
let inventory = [];

let weaponDamage = 0;
console.log("Starting weapon damage: " + weaponDamage);
console.log("When you buy a sword, weapon damage will increase to 10!");

let monsterDefense = 5;
console.log("Monster defense: " + monsterDefense);
console.log("Monsters can withstand some damage in combat!");

let healingPotionValue = 30;
console.log("Healing potion value: " + healingPotionValue);
console.log("A potion will restore 30 health!");

console.log("=================================");
console.log("       The Dragon's Quest        ");
console.log("=================================");
console.log("\nYour quest: Defeat the dragon in the mountains!");

playerName = readline.question("\nWhat is your name, brave adventurer? ");
console.log("\nWelcome, " + playerName + "!");
console.log("You start with " + playerGold + " gold.");

let gameRunning = true;
let currentLocation = "village";
let firstVisit = true;
let hasWeapon = false;
let hasPotion = false;
let hasArmor = false;

function showStatus() {
   console.log("\n=== " + playerName + "'s Status ===");
   console.log("Health: " + playerHealth);
   console.log("Gold: " + playerGold);
   console.log("Location: " + currentLocation);
}

function showLocation() {
   console.log("\n=== " + currentLocation.toUpperCase() + " ===");
   
   if (currentLocation === "village") {
       console.log("You're in a bustling village. The blacksmith and market are nearby.");
       console.log("\nWhat would you like to do?");
       console.log("1: Go to blacksmith");
       console.log("2: Go to market");
       console.log("3: Enter forest");
       console.log("4: Check status");
       console.log("5: Check inventory");
       console.log("6: Quit game");
   } 
   else if (currentLocation === "blacksmith") {
       console.log("The heat from the forge fills the air. Weapons and armor line the walls.");
       console.log("\nWhat would you like to do?");
       console.log("1: Return to village");
       console.log("2: Check status");
       console.log("3: Check inventory");
       console.log("4: Quit game");
   }
   else if (currentLocation === "market") {
       console.log("Merchants sell their wares from colorful stalls. A potion seller catches your eye.");
       console.log("\nWhat would you like to do?");
       console.log("1: Return to village");
       console.log("2: Check status");
       console.log("3: Check inventory");
       console.log("4: Quit game");
   }
}

function move(choiceNum) {
   let validMove = false;
   
   if (currentLocation === "village") {
       if (choiceNum === 1) {
           currentLocation = "blacksmith";
           console.log("\nYou enter the blacksmith's shop.");
           validMove = true;
       }
       else if (choiceNum === 2) {
           currentLocation = "market";
           console.log("\nYou enter the market.");
           validMove = true;
       }
       else if (choiceNum === 3) {
           currentLocation = "forest";
           console.log("\nYou venture into the forest...");
           validMove = true;
       }
   }
   else if (currentLocation === "blacksmith" || currentLocation === "market") {
       if (choiceNum === 1) {
           currentLocation = "village";
           console.log("\nYou return to the village center.");
           validMove = true;
       }
   }
   
   return validMove;
}

function handleCombat() {
   if (hasWeapon) {
       console.log("You have a sword! You attack!");
       console.log("Victory! You found 10 gold!");
       playerGold += 10;
       return true;
   } else {
       console.log("Without a weapon, you must retreat!");
       updateHealth(-20);
       return false;
   }
}

function updateHealth(amount) {
   playerHealth += amount;
   
   if (playerHealth > 100) {
       playerHealth = 100;
       console.log("You're at full health!");
   }
   if (playerHealth < 0) {
       playerHealth = 0;
       console.log("You're gravely wounded!");
   }
   
   console.log("Health is now: " + playerHealth);
   return playerHealth;
}

function checkInventory() {
   console.log("\n=== INVENTORY ===");
   if (!hasWeapon && !hasPotion && !hasArmor) {
       console.log("Your inventory is empty!");
       return;
   }
   
   if (hasWeapon) console.log("- Sword");
   if (hasPotion) console.log("- Health Potion");
   if (hasArmor) console.log("- Shield");
}

while (gameRunning) {
   showLocation();
   
   let validChoice = false;
   while (!validChoice) {
       try {
           let choice = readline.question("\nEnter choice (number): ");
           
           if (choice.trim() === "") {
               throw "Please enter a number!";
           }
           
           let choiceNum = parseInt(choice);
           if (isNaN(choiceNum)) {
               throw "That's not a number! Please enter a number.";
           }
           
           if (currentLocation === "village") {
               if (choiceNum < 1 || choiceNum > 6) {
                   throw "Please enter a number between 1 and 6.";
               }
               
               validChoice = true;
               
               if (choiceNum <= 3) {
                   if (!move(choiceNum)) {
                       console.log("\nYou can't go there!");
                   }
                   else if (choiceNum === 3) {
                       console.log("\nA monster appears!");
                       if (!handleCombat()) {
                           currentLocation = "village";
                       }
                   }
               }
               else if (choiceNum === 4) {
                   showStatus();
               }
               else if (choiceNum === 5) {
                   checkInventory();
               }
               else if (choiceNum === 6) {
                   gameRunning = false;
                   console.log("\nThanks for playing!");
               }
           }
           else if (currentLocation === "blacksmith" || currentLocation === "market") {
               if (choiceNum < 1 || choiceNum > 4) {
                   throw "Please enter a number between 1 and 4.";
               }
               
               validChoice = true;
               
               if (choiceNum === 1) {
                   move(choiceNum);
               }
               else if (choiceNum === 2) {
                   showStatus();
               }
               else if (choiceNum === 3) {
                   checkInventory();
               }
               else if (choiceNum === 4) {
                   gameRunning = false;
                   console.log("\nThanks for playing!");
               }
           }
           
       } catch (error) {
           console.log("\nError: " + error);
           console.log("Please try again!");
       }
   }

   if (playerHealth <= 0) {
       console.log("\nGame Over! Your health reached 0!");
       gameRunning = false;
   }
}