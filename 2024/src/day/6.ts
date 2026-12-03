import { exit } from "process";
import { splitByLineBreak } from "../utils.js";


const directionMap: { [key: string]: number[] } = {
    '^': [-1, 0], // up
    '>': [0, 1],  // right
    'v': [1, 0],  // down
    '<': [0, -1] // left
}

const rotateMap: { [key: string]: string } = {
    '^': '>',
    '>': 'v',
    'v': '<',
    '<': '^'
}

function setup() {
    const data = splitByLineBreak('src/assets/6.txt');
    return data;
}

function part1(data: string[]) {

    let deepData: string[] = JSON.parse(JSON.stringify(data));
    let startingString = data.find((row) => row.includes('^') || row.includes('>') || row.includes('v') || row.includes('<'));

    if (!startingString) return 0;
    let directionalChar = startingString.replaceAll(/\.|#/g, '');
    let direction = directionMap[directionalChar];

    const startingXPosition = startingString.indexOf(directionalChar);
    const startingYPosition = data.indexOf(startingString);

    let currentXPosition = startingXPosition;
    let currentYPosition = startingYPosition;


    while (data[currentYPosition + direction[0]] && data[currentYPosition + direction[0]][currentXPosition + direction[1]]) // going up or down
    {
        data[currentYPosition] = data[currentYPosition].substring(0, currentXPosition) + 'X' + data[currentYPosition].substring(currentXPosition + 1, data[currentYPosition].length);

        if (data[currentYPosition + direction[0]][currentXPosition + direction[1]] === '#') {

            directionalChar = rotateMap[directionalChar];
            direction = directionMap[directionalChar];
            continue;
        }

        currentXPosition = currentXPosition + direction[1];
        currentYPosition = currentYPosition + direction[0];
    }

    data[currentYPosition] = data[currentYPosition].substring(0, currentXPosition) + 'X' + data[currentYPosition].substring(currentXPosition + 1, data[currentYPosition].length);


    let part1count = 0;

    const visitedKeys = ['X', '^', '<', '>', 'v'];
    for (let i = 0; i < data.length; i++) {
        for (let j = 0; j < data[i].length; j++) {
            if (visitedKeys.includes(data[i][j])) {
                part1count++;
            }
        }
    }
    const part2count = part2(deepData);
    return { part1count, part2count };
}



function part2(data: string[]) {

    let spots: number[][] = [];
    for (let i = 0; i < data.length; i++) {
        for (let j = 0; j < data[i].length; j++) {
            if (!['#', '^', '>', '<', 'v'].includes(data[i][j])) {
                spots.push([i, j]);
            }
        }
    }

    let count = 0;
    for (const place of spots) {
        let visitedMap: { [key: string]: number[][] } = {};
        const alteredData: string[] = JSON.parse(JSON.stringify(data));

        alteredData[place[0]] = alteredData[place[0]].substring(0, place[1]) + '#' + alteredData[place[0]].substring(place[1] + 1, alteredData[place[0]].length);
        let startingString = alteredData.find((row) => row.includes('^') || row.includes('>') || row.includes('v') || row.includes('<'));

        if (!startingString) continue;;
        let directionalChar = startingString.replaceAll(/\.|#/g, '');
        let direction = directionMap[directionalChar];

        let currentXPosition = startingString.indexOf(directionalChar);
        let currentYPosition = alteredData.indexOf(startingString);

        visitedMap[directionalChar] = [];
        visitedMap[directionalChar].push([currentYPosition, currentXPosition]);

        while (alteredData[currentYPosition + direction[0]] && alteredData[currentYPosition + direction[0]][currentXPosition + direction[1]]) {
            if (alteredData[currentYPosition + direction[0]][currentXPosition + direction[1]] === '#') {
                directionalChar = rotateMap[directionalChar];
                direction = directionMap[directionalChar];

                if (!visitedMap[directionalChar]) { visitedMap[directionalChar] = []; }
                const duplicates = visitedMap[directionalChar].find((coords) => coords[0] === currentYPosition && coords[1] === currentXPosition);
                if (duplicates?.length) {
                    count++;
                    break;
                }
                visitedMap[directionalChar].push([currentYPosition, currentXPosition]);
                continue;
            }

            currentXPosition = currentXPosition + direction[1];
            currentYPosition = currentYPosition + direction[0];
        }
    }
    return count;
}




const data = setup();
console.log(part1(data));




