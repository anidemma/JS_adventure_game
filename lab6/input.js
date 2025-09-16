let readline = require('readline-sync');
let age = readline.question("What is your age? ");

try {
    let ageNumber = Number(age);

    if (isNaN(ageNumber)) {
        throw "That's not a valid age!";
    }
    
    if (ageNumber < 0 || ageNumber > 120) {
        throw "Age must be between 0 and 120!";
    }
    
    if (ageNumber >= 16) {
        console.log("You are old enough to drive!");
    } else {
        console.log("You are not old enough to drive yet.");
    }
    
} catch (error) {
    console.log("Error: " + error);
}