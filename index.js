
const readline = require('readline');
const { writeToFile, readFromFile } = require('./fileOperations');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function showMenu() {
    console.log("\n=== File I/O Proof of Concept ===");
    console.log("Author: Your Full Name");
    console.log("1. Write to File");
    console.log("2. Read from File");
    console.log("3. Exit");
    rl.question("Choose an option (1-3): ", handleMenu);
}

function handleMenu(choice) {
    switch (choice) {
        case '1':
            rl.question("Enter text to write: ", (text) => {
                rl.question("Enter filename: ", (filename) => {
                    writeToFile(filename, text);
                    showMenu();
                });
            });
            break;
        case '2':
            rl.question("Enter filename: ", (filename) => {
                readFromFile(filename);
                showMenu();
            });
            break;
        case '3':
            console.log("Exiting program. Goodbye.");
            rl.close();
            break;
        default:
            console.log("Invalid choice.");
            showMenu();
    }
}

showMenu();
