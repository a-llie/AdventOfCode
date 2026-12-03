import { splitByLineBreak } from "../utils.js";


const nodeMap: { [key: string]: string } = { 'X': 'M', 'M': 'A', 'A': 'S' };

function findLetterPositions(data: string[], regex: RegExp): number[][] {
    const letters = [];
    for (const dataRow of data) {

        let matches = dataRow.matchAll(regex);
        if (!matches) continue;
        for (const match of matches) {
            letters.push([data.indexOf(dataRow), match.index]);
        }
    }

    return letters;
}


function findStringStartingPoint(charPos: number[], data: string[], searchingFor: string = 'XMAS'): { count: number, positions: number[][][] } {
    const positions: number[][][] = [];

    const directionalMap: { [key: number]: { direction: string, coords: number[] } } = {
        0: { direction: 'left', coords: [charPos[0] + 0, charPos[1] - 1] },
        1: { direction: 'right', coords: [charPos[0] + 0, charPos[1] + 1] },
        2: { direction: 'up', coords: [charPos[0] - 1, charPos[1] + 0] },
        3: { direction: 'down', coords: [charPos[0] + 1, charPos[1] + 0] },
        4: { direction: 'upLeft', coords: [charPos[0] - 1, charPos[1] - 1] },
        5: { direction: 'upRight', coords: [charPos[0] - 1, charPos[1] + 1] },
        6: { direction: 'downLeft', coords: [charPos[0] + 1, charPos[1] - 1] },
        7: { direction: 'downRight', coords: [charPos[0] + 1, charPos[1] + 1] }
    }

    const eightAdjacent = Object.values(directionalMap).map((val) => val.coords);

    const posToCheck = [];
    const currentChar = data[charPos[0]][charPos[1]];

    for (const potentialPos of eightAdjacent) {
        if (data[potentialPos[0]] && data[potentialPos[0]][potentialPos[1]])
        {
            const position = data[potentialPos[0]][potentialPos[1]];
            if (position !== undefined) {
                posToCheck.push([potentialPos[0], potentialPos[1]]);
            }
        }
    }

    let count = 0;

    for (const pos of posToCheck) {
        const checkedLetter = data[pos[0]] && data[pos[0]][pos[1]] ? data[pos[0]][pos[1]] : null;

        if (nodeMap[currentChar] === checkedLetter) {
            let direction;
            for (let i = 0; i < eightAdjacent.length; i++) {

                if (pos[0] === eightAdjacent[i][0] && pos[1] === eightAdjacent[i][1]) {
                    direction = directionalMap[i].direction;
                    break;
                }
            }

            if (!direction) {
                continue;
            }
            const result = findXmasSubsequent([pos[0], pos[1]], data, `${currentChar}${checkedLetter}`, direction, [charPos, pos], searchingFor);
            count += result.count;
            if (result.positions.length) positions.push(result.positions);
        }
    }

    return { count, positions };
}


function findXmasSubsequent(charPos: number[], data: string[], wordSoFar: string, direction: string, positions: number[][], searchingFor: string): { count: number, positions: number[][] } {
    const directionMap: { [key: string]: number[] } = { 'left': [0, -1], 'right': [0, 1], 'up': [-1, 0], 'down': [1, 0], 'upLeft': [-1, -1], 'upRight': [-1, 1], 'downLeft': [1, -1], 'downRight': [1, 1] };


    const checkPosition = [directionMap[direction][0] + charPos[0], directionMap[direction][1] + charPos[1]];
    const currentChar = data[charPos[0]][charPos[1]];

    let checkedLetter = data[checkPosition[0]] && data[checkPosition[0]][checkPosition[1]] ? data[checkPosition[0]][checkPosition[1]] : null;

    if (!checkedLetter) { return { count: 0, positions }; }

    if (nodeMap[currentChar] === checkedLetter) {
        if (`${wordSoFar}${checkedLetter}` === searchingFor) {
            positions.push(checkPosition);
            return { count: 1, positions };
        }
        else {
            positions.push(checkPosition);
            return findXmasSubsequent([checkPosition[0], checkPosition[1]], data, `${wordSoFar}${checkedLetter}`, direction, positions, searchingFor);
        }
    }
    return { count: 0, positions: [] };
}

function part1(data: string[]): number {
    const firstLetters = findLetterPositions(data, new RegExp(/X/, 'g'));
    let count = 0;

    for (const x of firstLetters) {
        count += findStringStartingPoint([x[0], x[1]], data).count;
    }

    return count;
}


function part2(data: string[]): number {
    const firstLetters = findLetterPositions(data, new RegExp(/M/, 'g'));
    let count = 0;
    const positions: number[][][] = [];

    for (const x of firstLetters) {
        const result = findStringStartingPoint([x[0], x[1]], data, 'MAS');
        for (const p of result.positions) {
            if (p.length === 3 && p[0][0] !== p[2][0] && p[0][1] !== p[2][1]) {
                p.sort((a, b) => { return a[0] - b[0] });
                positions.push(p);
            }
        }

    }


    for (let i = 0; i < positions.length - 1; i++) {
        for (let j = i + 1; j < positions.length; j++) {
            const coord1 = positions[i];
            const coord2 = positions[j];
            if (coord1[1][0] === coord2[1][0] && coord1[1][1] === coord2[1][1] &&
                Math.abs(coord1[0][1] - coord2[0][1]) === 2 &&
                Math.abs(coord1[2][1] - coord2[2][1]) === 2
            ) {
                count++;
            }
        }
    }

    return count;
}

const str = splitByLineBreak('src/assets/4.txt');
console.log(part1(str));
console.log(part2(str));