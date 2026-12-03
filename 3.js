const assert = require('node:assert');
const treeMap = require('./utils.js').readInputFile('3').split("\n").map((line) => line.split(""));

assert(treeMap.length > 0);
assert(treeMap[0].length > 0);

const trees = treeMap.reduce((acc, row, y) => {
    for (let i = 0; i < row.length; i++) {
        const element = row[i];
        
        if (element === "#") {
            acc.push({x: i, y});
        }
    }

    return acc;
}, []);

assert(trees.length > 0);

let squares = 0;

for (let i = 0; i < trees.length; i++) {
    const firstTree = trees[i];
    
    for (let j = i + 1; j < trees.length; j++) {
        const secondTree = trees[j];
        
        if (firstTree.y === secondTree.y) {
            const firstTwinY = firstTree.y + (secondTree.x - firstTree.x);
            const firstTreeXTwin = trees.find((t) => t.x === firstTree.x && t.y === firstTwinY);

            if (firstTreeXTwin !== undefined) {
                const secondTreeXTwin = trees.find((t) => t.x === secondTree.x && t.y === firstTreeXTwin.y);
                
                if (secondTreeXTwin !== undefined) {
                    squares++;
                }
            }
        }
    }
}

console.log("Part 1: " + squares);

squares = 0;

for (let i = 0; i < trees.length; i++) {
    const firstTree = trees[i];
    
    for (let j = i + 1; j < trees.length; j++) {
        const secondTree = trees[j];

        if (firstTree.x >= secondTree.x) {
            continue;
        }

        const xDistance = secondTree.x - firstTree.x;
        const yDistance = secondTree.y - firstTree.y;
        
        const thirdTree = trees.find((t) => t.x === firstTree.x - Math.abs(yDistance) && t.y === firstTree.y + Math.abs(xDistance));
        
        if (thirdTree !== undefined) {
            const fourthTree = trees.find((t) => t.x === thirdTree.x + xDistance && t.y === thirdTree.y + yDistance);
            
            if (fourthTree !== undefined) {
                squares++;
            }
        }
    }
}

console.log("Part 2: " + squares);