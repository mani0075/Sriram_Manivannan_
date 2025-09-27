/**
 * Author: Sriram Manivannan
 * Course: CST8002
 * Reference: W3Schools. "Node.js File System Modulue".
 */


const fs = require('fs');

// Write text to a .txt file
function writeToFile(filename, content) {
    if (!filename.endsWith('.txt')) {
        filename += '.txt';
    }

    if (fs.existsSync(filename)) {
        console.log(`File "${filename}" already exists. It will be overwritten.`);
    }

    fs.writeFileSync(filename, content, 'utf8');
    console.log(`Written to file: ${filename}`);
}

// Read text from a .txt file
function readFromFile(filename) {
    if (!filename.endsWith('.txt')) {
        filename += '.txt';
    }

    if (!fs.existsSync(filename)) {
        console.log(`File "${filename}" does not exist.`);
        return;
    }

    const data = fs.readFileSync(filename, 'utf8');
    console.log("\nFile content:");
    console.log(data);
}

module.exports = { writeToFile, readFromFile };
