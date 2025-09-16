/**
 * Checks if the player has good enough equipment to face the dragon
 * Requires the advanced weapon (steel sword) and any armor
 * @returns {boolean} True if well-equipped, false otherwise
 */
function hasGoodEquipment() {
  // Check for steel sword (by name) and any armor
  const hasSteelSword = inventory.some(item => item.name === "Steel Sword");
  const hasArmor = inventory.some(item => item.type === "armor");
  return hasSteelSword && hasArmor;
}
// ===========================================
// The Dragon's Quest - Text Adventure Game
// A progression-based learning project
// ===========================================

// Include readline for player input
const readline = require("readline-sync");

// Game state variables
let gameRunning = true;
let playerName = "";
let playerHealth = 100;
let playerGold = 20; // Starting gold
let currentLocation = "village";

// Weapon damage (starts at 0 until player buys a sword)
let weaponDamage = 0; // Base weapon damage
let monsterDefense = 5; // Monster's defense value
let healingPotionValue = 30; // How much health is restored

// Item templates with properties
const healthPotion = {
  name: "Health Potion",
  type: "potion",
  value: 5, // Cost in gold
  effect: 30, // Healing amount
  description: "Restores 30 health points",
};

const sword = {
  name: "Sword",
  type: "weapon",
  value: 10, // Cost in gold
  effect: 10, // Damage amount
  description: "A sturdy blade for combat",
};

// New item templates for progression
const woodenShield = {
  name: "Wooden Shield",
  type: "armor",
  value: 8, // Cost in gold
  effect: 5, // Protection amount
  description: "Reduces damage taken in combat",
};

const steelSword = {
  name: "Steel Sword",
  type: "weapon",
  value: 20, // Cost in gold (higher than basic sword)
  effect: 18, // Higher damage than basic sword
  description: "A sharp steel blade for advanced adventurers",
};

const ironShield = {
  name: "Iron Shield",
  type: "armor",
  value: 16, // Cost in gold (higher than wooden shield)
  effect: 10, // Better protection than wooden shield
  description: "Offers strong protection in battle",
};

// Create empty inventory array (from previous lab)
let inventory = []; // Will now store item objects instead of strings

// ===========================
// Item Management Helper Functions
// ===========================

/**
 * Returns all items in inventory matching the given type
 * @param {string} type - The type of item (e.g., "weapon", "armor", "potion")
 * @returns {Array} Array of matching item objects
 */
function getItemsByType(type) {
  return inventory.filter(item => item.type === type);
}

/**
 * Returns the item of the given type with the highest effect value
 * @param {string} type - The type of item (e.g., "weapon", "armor")
 * @returns {Object|null} The best item object or null if none found
 */
function getBestItem(type) {
  const items = getItemsByType(type);
  if (items.length === 0) return null;
  return items.reduce((best, item) => (item.effect > best.effect ? item : best), items[0]);
}

// ===========================
// Display Functions
// Functions that show game information to the player
// ===========================

/**
 * Shows the player's current stats
 * Displays health, gold, and current location
 */
function showStatus() {
  console.log("\n=== " + playerName + "'s Status ===");
  console.log("❤️  Health: " + playerHealth);
  console.log("💰 Gold: " + playerGold);
  console.log("📍 Location: " + currentLocation);

  // Enhanced inventory display with item details
  console.log("🎒 Inventory: ");
  if (inventory.length === 0) {
    console.log("   Nothing in inventory");
  } else {
    inventory.forEach((item, index) => {
      console.log(
        "   " + (index + 1) + ". " + item.name + " - " + item.description
      );
    });
  }
}

/**
 * Shows the current location's description and available choices
 */
function showLocation() {
  console.log("\n=== " + currentLocation.toUpperCase() + " ===");

  if (currentLocation === "village") {
    console.log("You're in a bustling village. The blacksmith and market are nearby.");
    console.log("\nWhat would you like to do?");
    console.log("1: Go to blacksmith");
    console.log("2: Go to market");
    console.log("3: Enter forest (fight monsters)");
    console.log("4: Check status");
    console.log("5: Use item");
    console.log("6: Help");
    console.log("7: Quit game");
  } else if (currentLocation === "blacksmith") {
    console.log("The heat from the forge fills the air. Weapons and armor line the walls.");
    console.log("\nWhat would you like to do?");
    console.log("1: Buy sword (" + sword.value + " gold)");
    console.log("2: Buy steel sword (" + steelSword.value + " gold)");
    console.log("3: Buy wooden shield (" + woodenShield.value + " gold)");
    console.log("4: Buy iron shield (" + ironShield.value + " gold)");
    console.log("5: Return to village");
    console.log("6: Check status");
    console.log("7: Use item");
    console.log("8: Help");
    console.log("9: Quit game");
  } else if (currentLocation === "market") {
    console.log("Merchants sell their wares from colorful stalls. A potion seller catches your eye.");
    console.log("\nWhat would you like to do?");
    console.log("1: Buy potion (" + healthPotion.value + " gold)");
    console.log("2: Return to village");
    console.log("3: Check status");
    console.log("4: Use item");
    console.log("5: Help");
    console.log("6: Quit game");
  } else if (currentLocation === "forest") {
    console.log("The forest is dark and foreboding. You hear strange noises all around you.");
    console.log("\nWhat would you like to do?");
    console.log("1: Fight a monster");
    console.log("2: Return to village");
    console.log("3: Check status");
    console.log("4: Use item");
    console.log("5: Help");
    console.log("6: Quit game");
  } else if (currentLocation === "mountain") {
    console.log("You stand before the dragon's lair in the mountains. The final challenge awaits.");
    console.log("\nWhat would you like to do?");
    console.log("1: Fight the dragon");
    console.log("2: Return to village");
    console.log("3: Check status");
    console.log("4: Use item");
    console.log("5: Help");
    console.log("6: Quit game");
  }
}

// ===========================
// Combat Functions
// Functions that handle battles and health
// ===========================

/**
 * Checks if player has an item of specified type
 * @param {string} type The type of item to check for
 * @returns {boolean} True if player has the item type
 */
function hasItemType(type) {
  return inventory.some((item) => item.type === type);
}

/**
 * Handles monster and dragon battles
 * Checks if player has weapon and manages combat results
 * @param {boolean} isDragon - True if this is a dragon battle (default: false)
 * @returns {boolean} true if player wins, false if they retreat or lose
 */
function handleCombat(isDragon = false) {
  if (isDragon) {
    console.log("\nThe mighty DRAGON towers before you! Flames flicker in its jaws...");
    if (!hasGoodEquipment()) {
      console.log("You are not well-equipped enough to face the dragon!");
      updateHealth(-50);
      console.log("You barely escape with your life!");
      return false;
    }
    // Player has steel sword and armor
    let weapon = getBestItem("weapon");
    let armor = getBestItem("armor");
    if (weapon) {
      console.log("You automatically equip your best weapon: " + weapon.name + " (Damage: " + weapon.effect + ")");
    }
    if (armor) {
      console.log("You automatically equip your best armor: " + armor.name + " (Protection: " + armor.effect + ")");
    }
    // Dragon stats
    let dragonHealth = 50;
    let dragonAttack = 20;
    let playerAttack = weapon ? weapon.effect : 0;
    let playerDefense = armor ? armor.effect : 0;
    // Player attacks dragon
    console.log("You strike with your " + weapon.name + "!");
    dragonHealth -= playerAttack;
    if (dragonHealth <= 0) {
      console.log("You slay the dragon in a single heroic blow!");
      console.log("Victory! You are a legend!");
      return true;
    } else {
      // Dragon breathes fire
      let rawDamage = dragonAttack;
      let protection = playerDefense;
      let damageTaken = rawDamage - protection;
      if (damageTaken < 1) damageTaken = 1;
      updateHealth(-damageTaken);
      console.log("The dragon attacks! Base damage: " + rawDamage + ". Your armor blocks: " + protection + ".");
      console.log("You take " + damageTaken + " damage!");
      if (playerHealth > 0) {
        console.log("You manage to escape, but the dragon still lives...");
        return false;
      } else {
        console.log("The dragon's flames overwhelm you. You fall in battle!");
        return false;
      }
    }
  } else {
    // Regular monster battle
    let weapon = getBestItem("weapon");
    let armor = getBestItem("armor");
    if (weapon) {
      console.log("You automatically equip your best weapon: " + weapon.name + " (Damage: " + weapon.effect + ")");
    }
    if (armor) {
      console.log("You automatically equip your best armor: " + armor.name + " (Protection: " + armor.effect + ")");
    }
    // Monster stats
    let monsterHealth = 20;
    let monsterAttack = 10;
    let playerAttack = weapon ? weapon.effect : 0;
    let playerDefense = armor ? armor.effect : 0;
    // Player attacks monster
    console.log("You attack with your " + weapon.name + "!");
    monsterHealth -= playerAttack;
    if (monsterHealth <= 0) {
      console.log("You defeat the monster!");
      console.log("Victory! You found 10 gold!");
      playerGold += 10;
      return true;
    } else {
      // Monster attacks back
      let rawDamage = monsterAttack;
      let protection = playerDefense;
      let damageTaken = rawDamage - protection;
      if (damageTaken < 1) damageTaken = 1;
      updateHealth(-damageTaken);
      console.log("The monster attacks! Base damage: " + rawDamage + ". Your armor blocks: " + protection + ".");
      console.log("You take " + damageTaken + " damage!");
      if (playerHealth > 0) {
        console.log("You manage to escape, but the monster still lives...");
        return false;
      } else {
        console.log("The monster overwhelms you. You fall in battle!");
        return false;
      }
    }
  }
}

/**
 * Updates player health, keeping it between 0 and 100
 * @param {number} amount Amount to change health by (positive for healing, negative for damage)
 * @returns {number} The new health value
 */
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

// ===========================
// Item Functions
// Functions that handle item usage and inventory
// ===========================

/**
 * Handles using items like potions
 * @returns {boolean} true if item was used successfully, false if not
 */
function useItem() {
  if (inventory.length === 0) {
    console.log("\nYou have no items!");
    return false;
  }

  console.log("\n=== Inventory ===");
  inventory.forEach((item, index) => {
    console.log(index + 1 + ". " + item.name);
  });

  let choice = readline.question("Use which item? (number or 'cancel'): ");
  if (choice === "cancel") return false;

  let index = parseInt(choice) - 1;
  if (index >= 0 && index < inventory.length) {
    let item = inventory[index];

    if (item.type === "potion") {
      console.log("\nYou drink the " + item.name + ".");
      updateHealth(item.effect);
      inventory.splice(index, 1);
      console.log("Health restored to: " + playerHealth);
      return true;
    } else if (item.type === "weapon") {
      console.log("\nYou ready your " + item.name + " for battle.");
      return true;
    }
  } else {
    console.log("\nInvalid item number!");
  }
  return false;
}

/**
 * Displays the player's inventory
 */
function checkInventory() {
  console.log("\n=== INVENTORY ===");
  if (inventory.length === 0) {
    console.log("Your inventory is empty!");
    return;
  }

  // Display all inventory items with numbers and descriptions
  inventory.forEach((item, index) => {
    console.log(index + 1 + ". " + item.name + " - " + item.description);
  });
}

// ===========================
// Shopping Functions
// Functions that handle buying items
// ===========================

/**
 * Handles purchasing items at the blacksmith (weapons and armor)
 */
function buyFromBlacksmith() {
  const shopItems = [
    sword,
    steelSword,
    woodenShield,
    ironShield
  ];
  console.log("\n=== Blacksmith Shop ===");
  shopItems.forEach((item, idx) => {
    console.log((idx + 1) + ": " + item.name + " (" + item.value + " gold) - " + item.description);
  });
  console.log((shopItems.length + 1) + ": Cancel");
  let choice = readline.question("Buy which item? (number): ");
  let index = parseInt(choice) - 1;
  if (index >= 0 && index < shopItems.length) {
    let item = shopItems[index];
    if (playerGold >= item.value) {
      playerGold -= item.value;
      inventory.push({ ...item });
      console.log("You bought a " + item.name + " for " + item.value + " gold!");
      console.log("Gold remaining: " + playerGold);
    } else {
      console.log("Not enough gold for that item!");
    }
  } else {
    console.log("No purchase made.");
  }
}

/**
 * Handles purchasing items at the market (potions)
 */
function buyFromMarket() {
  const shopItems = [healthPotion];
  console.log("\n=== Market Stall ===");
  shopItems.forEach((item, idx) => {
    console.log((idx + 1) + ": " + item.name + " (" + item.value + " gold) - " + item.description);
  });
  console.log((shopItems.length + 1) + ": Cancel");
  let choice = readline.question("Buy which item? (number): ");
  let index = parseInt(choice) - 1;
  if (index >= 0 && index < shopItems.length) {
    let item = shopItems[index];
    if (playerGold >= item.value) {
      playerGold -= item.value;
      inventory.push({ ...item });
      console.log("You bought a " + item.name + " for " + item.value + " gold!");
      console.log("Gold remaining: " + playerGold);
    } else {
      console.log("Not enough gold for that item!");
    }
  } else {
    console.log("No purchase made.");
  }
}

// ===========================
// Help System
// Provides information about available commands
// ===========================

/**
 * Shows all available game commands and how to use them
 */
function showHelp() {
  console.log("\n=== AVAILABLE COMMANDS ===");

  console.log("\nMovement Commands:");
  console.log("- In the village, choose 1-3 to travel to different locations");
  console.log(
    "- In other locations, choose the return option to go back to the village"
  );

  console.log("\nBattle Information:");
  console.log("- You need a weapon to win battles");
  console.log("- Weapons have different damage values");
  console.log("- Monsters appear in the forest");
  console.log("- Without a weapon, you'll lose health when retreating");

  console.log("\nItem Usage:");
  console.log("- Health potions restore health based on their effect value");
  console.log(
    "- You can buy potions at the market for " + healthPotion.value + " gold"
  );
  console.log(
    "- You can buy a sword at the blacksmith for " + sword.value + " gold"
  );

  console.log("\nOther Commands:");
  console.log("- Choose the status option to see your health and gold");
  console.log("- Choose the help option to see this message again");
  console.log("- Choose the quit option to end the game");

  console.log("\nTips:");
  console.log("- Keep healing potions for dangerous areas");
  console.log("- Defeat monsters to earn gold");
  console.log("- Health can't go above 100");
}

// ===========================
// Movement Functions
// Functions that handle player movement
// ===========================

/**
 * Handles movement between locations
 * @param {number} choiceNum The chosen option number
 * @returns {boolean} True if movement was successful
 */
function move(choiceNum) {
  let validMove = false;
  if (currentLocation === "village") {
    if (choiceNum === 1) {
      currentLocation = "blacksmith";
      console.log("\nYou enter the blacksmith's shop.");
      validMove = true;
    } else if (choiceNum === 2) {
      currentLocation = "market";
      console.log("\nYou enter the market.");
      validMove = true;
    } else if (choiceNum === 3) {
      currentLocation = "forest";
      console.log("\nYou venture into the forest...");
      validMove = true;
      // Trigger combat when entering forest
      console.log("\nA monster appears!");
      if (!handleCombat()) {
        currentLocation = "village";
      }
    } else if (choiceNum === 4) {
      if (hasGoodEquipment()) {
        currentLocation = "mountain";
        console.log("\nYou climb the mountain to face the dragon!");
        validMove = true;
      } else {
        console.log("\nYou sense danger ahead. You need better equipment to face the dragon in the mountains.");
        validMove = false;
      }
    }
  } else if (currentLocation === "blacksmith") {
    if (choiceNum === 5) {
      currentLocation = "village";
      console.log("\nYou return to the village center.");
      validMove = true;
    }
  } else if (currentLocation === "market") {
    if (choiceNum === 2) {
      currentLocation = "village";
      console.log("\nYou return to the village center.");
      validMove = true;
    }
  } else if (currentLocation === "forest") {
    if (choiceNum === 2) {
      currentLocation = "village";
      console.log("\nYou hurry back to the safety of the village.");
      validMove = true;
    } else if (choiceNum === 1) {
      // Fight a monster in the forest
      console.log("\nA monster appears!");
      handleCombat();
      validMove = false; // Stay in forest after fight
    }
  } else if (currentLocation === "mountain") {
    if (choiceNum === 1) {
      // Fight the dragon
      const victory = handleCombat(true);
      if (victory) {
        showVictory();
        gameRunning = false;
      }
      validMove = false; // Stay in mountain after fight
    } else if (choiceNum === 2) {
      currentLocation = "village";
      console.log("\nYou descend the mountain and return to the village.");
      validMove = true;
    }
  }
  return validMove;
}

/**
 * Displays a special ending for defeating the dragon
 */
function showVictory() {
  console.log("\n==============================");
  console.log("     VICTORY! THE DRAGON IS SLAIN!    ");
  console.log("==============================");
  console.log("Congratulations, " + playerName + "! You have defeated the dragon and saved the land.");
  console.log("\nFinal Stats:");
  console.log("❤️  Health: " + playerHealth);
  console.log("💰 Gold: " + playerGold);
  console.log("🎒 Inventory: " + (inventory.length > 0 ? inventory.map(i => i.name).join(", ") : "Empty"));
  console.log("\nThank you for playing The Dragon's Quest!");
}

// ===========================
// Input Validation
// Functions that validate player input
// ===========================

/**
 * Validates if a choice number is within valid range
 * @param {string|number} input The user input to validate
 * @param {number} max The maximum valid choice number
 * @returns {boolean} True if choice is valid
 */
function isValidChoice(input, max) {
  if (input === undefined || input === null || input === "") return false;
  let num = parseInt(input);
  return !isNaN(num) && num >= 1 && num <= max;
}

// ===========================
// Main Game Loop
// Controls the flow of the game
// ===========================

if (require.main === module) {
  // Uncomment to run debug tests:
  // debugItemHelpers();
  console.log("=================================");
  console.log("       The Dragon's Quest        ");
  console.log("=================================");
  console.log("\nYour quest: Defeat the dragon in the mountains!");

  // Get player's name
  playerName = readline.question("\nWhat is your name, brave adventurer? ");
  console.log("\nWelcome, " + playerName + "!");
  console.log("You start with " + playerGold + " gold.");

  while (gameRunning) {
    showLocation();
    let validChoice = false;
    while (!validChoice) {
      try {
        let choice = readline.question("\nEnter choice (number): ");
        let maxChoice = 7;
        if (currentLocation === "blacksmith") maxChoice = 9;
        else if (currentLocation === "market") maxChoice = 6;
        else if (currentLocation === "forest") maxChoice = 6;
        else if (currentLocation === "mountain") maxChoice = 6;
        if (!isValidChoice(choice, maxChoice)) {
          throw `Please enter a number between 1 and ${maxChoice}.`;
        }
        let choiceNum = parseInt(choice);
        validChoice = true;
        // Handle choices based on location
        if (currentLocation === "village") {
          if (choiceNum <= 4) {
            move(choiceNum);
          } else if (choiceNum === 5) {
            showStatus();
          } else if (choiceNum === 6) {
            showHelp();
          } else if (choiceNum === 7) {
            gameRunning = false;
            console.log("\nThanks for playing!");
          }
        } else if (currentLocation === "blacksmith") {
          if (choiceNum >= 1 && choiceNum <= 4) {
            buyFromBlacksmith();
          } else if (choiceNum === 5) {
            move(choiceNum);
          } else if (choiceNum === 6) {
            showStatus();
          } else if (choiceNum === 7) {
            useItem();
          } else if (choiceNum === 8) {
            showHelp();
          } else if (choiceNum === 9) {
            gameRunning = false;
            console.log("\nThanks for playing!");
          }
        } else if (currentLocation === "market") {
          if (choiceNum === 1) {
            buyFromMarket();
          } else if (choiceNum === 2) {
            move(choiceNum);
          } else if (choiceNum === 3) {
            showStatus();
          } else if (choiceNum === 4) {
            useItem();
          } else if (choiceNum === 5) {
            showHelp();
          } else if (choiceNum === 6) {
            gameRunning = false;
            console.log("\nThanks for playing!");
          }
        } else if (currentLocation === "forest") {
          if (choiceNum === 1 || choiceNum === 2) {
            move(choiceNum);
          } else if (choiceNum === 3) {
            showStatus();
          } else if (choiceNum === 4) {
            useItem();
          } else if (choiceNum === 5) {
            showHelp();
          } else if (choiceNum === 6) {
            gameRunning = false;
            console.log("\nThanks for playing!");
          }
        } else if (currentLocation === "mountain") {
          if (choiceNum === 1 || choiceNum === 2) {
            move(choiceNum);
          } else if (choiceNum === 3) {
            showStatus();
          } else if (choiceNum === 4) {
            useItem();
          } else if (choiceNum === 5) {
            showHelp();
          } else if (choiceNum === 6) {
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
}
