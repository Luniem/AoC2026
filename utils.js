function readInputFile(day) {
    const fs = require('fs');

    const inputFolder = process.argv.slice(2).includes('--test') ? 'test-inputs' : 'inputs';
    return fs.readFileSync(`${inputFolder}/${day}`, 'utf8');
}

module.exports = {
    readInputFile
};