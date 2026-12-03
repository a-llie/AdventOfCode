import { splitByLineBreak } from "../utils.js";

const startingChar = '0'; 
const endingChar = '9';

const directionMap: { [key: string]: number[] } = {
    'up': [-1, 0],
    'right': [0, 1],
    'down': [1, 0],
    'left': [0, -1]
}

const reachedMap: { [key: string]: string[] } = {};

function setup() {
    const data = splitByLineBreak('src/assets/10.txt');
    return data;
}

function locateZeros(data: string[]) {
    const zeroes: number[][] = [];
    for (let i = 0; i < data.length; i++) {
        for (let j = 0; j < data[i].length; j++) {
            if (data[i][j] === startingChar) {
                zeroes.push([i, j]);
            }
        }
    }

    return zeroes;
}

function move(data: string[], currPos: number[], startingPoint: number[], part1: boolean = true) {
    let count = 0;
    const currNum = parseInt(data[currPos[0]][currPos[1]]);

    for (const key of Object.keys(directionMap)) {
        try {
            const direction = data[currPos[0] + directionMap[key][0]][currPos[1] + directionMap[key][1]];
            if (direction && parseInt(direction) === currNum + 1) {
                if (direction === endingChar) {
                    if (part1) {
                        if (!reachedMap[JSON.stringify(startingPoint)]) {
                            reachedMap[JSON.stringify(startingPoint)] = [];
                        }
                        if (!reachedMap[JSON.stringify(startingPoint)].includes(JSON.stringify([currPos[0] + directionMap[key][0], currPos[1] + directionMap[key][1]]))) {
                            reachedMap[JSON.stringify(startingPoint)].push(JSON.stringify([currPos[0] + directionMap[key][0], currPos[1] + directionMap[key][1]]));
                            count++;
                        }
                    } else {
                        count++;
                    }

                } else {
                    count += move(data, [currPos[0] + directionMap[key][0], currPos[1] + directionMap[key][1]], startingPoint, part1)
                }
            }
        } catch {
            continue;
        }
    }
    return count;
}

function problem(data: string[],part1:boolean = false) {
    const zeroes = locateZeros(data);
    let count = 0;

    for (const nine of zeroes) {
        count += move(data, nine, nine, part1);
    }
    return count;
}

const data = setup(); 
console.log(problem(data, true));
console.log(problem(data, false));