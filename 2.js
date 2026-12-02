const assert = require('node:assert');
const program = require('./utils.js').readInputFile('2');

assert(program.length > 0);

const WAYPOINT_PATTERN = ['r', 'o', 'y', 'g', 'b', 'v'];

console.log("Part 1: " + executeProgram(program));

const indexedWaypoints = program.split("").map((i) => WAYPOINT_PATTERN.findIndex((w) => w === i));
indexedWaypoints.sort((a, b) => {
    if (a === 0) return -1;
    if (b === 0) return 1;
    return b-a;
});
const rearrangedProgram = indexedWaypoints.map((i) => WAYPOINT_PATTERN[i]);


console.log("Part 2: " + executeProgram(rearrangedProgram));

function executeProgram(program) {
    let currWaypointIndex = '0';
    let steps = 0;

    for (let i = 0; i < program.length; i++) {
        const nextWaypoint = program[i];
        
        const nextWaypointIndex = WAYPOINT_PATTERN.findIndex((w) => w === nextWaypoint);
        assert(nextWaypointIndex !== -1);

        steps += (nextWaypointIndex <= currWaypointIndex ? nextWaypointIndex + WAYPOINT_PATTERN.length : nextWaypointIndex) - currWaypointIndex;
        currWaypointIndex = nextWaypointIndex;
    }

    return steps;
}