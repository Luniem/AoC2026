const assert = require('node:assert');
const inputFile = require('./utils.js').readInputFile('1');

const ids = inputFile.split('\n').map(id => parseInt(id));

assert(ids.length > 0);
assert(ids.every((id) => !isNaN(id)))

const countMap = ids.reduce((idMap, currentId) => {
    const mapEntry = idMap.get(currentId);
    if (mapEntry === undefined) {
        idMap.set(currentId, 1);
    } else {
        idMap.set(currentId, mapEntry + 1);
    }
    return idMap;
}, new Map())

assert(countMap.size > 0);

const countArray = Array.from(countMap);
countArray.sort((a,b) => b[1] - a[1]);

console.log("Part 1: " + (countArray.slice(0, 3).reduce((prev, curr) => prev * curr[0], 1)));
console.log("Part 2: " + (countArray.slice(countArray.length - 3, countArray.length).reduce((prev, curr) => prev * curr[0], 1)));
