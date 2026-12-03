
import { readFileSync } from 'fs';

function cleanData(data: string) {
    return data.split("\n").map((x) => x.trim());
}

function p1(data: string[]) {
    const treePoses: string[] = [];
    for (let i = 0; i < data.length; i++) {
        for (let j = 0; j < data[i].length; j++) {
            if (data[i][j] === '#') {
                treePoses.push(`${i},${j}`);
            }
        }
    }


    const getY = (pos: string) => pos.split(',')[0];
    const getX = (pos: string) => pos.split(',')[1];

    let squares = 0;
    for (let i = 0; i < treePoses.length; i++) {
        let yNeighbours = treePoses.filter((x) => getY(x) === getY(treePoses[i]) && getX(x) > getX(treePoses[i]));

        for (let j = 0; j < yNeighbours.length; j++) {
            let distance = Number(getX(yNeighbours[j])) - Number(getX(treePoses[i]));
            let bottomLeft = `${Number(getY(treePoses[i])) + distance},${getX(treePoses[i])}`;
            let bottomRight = `${Number(getY(yNeighbours[j])) + distance},${getX(yNeighbours[j])}`;

            if (treePoses.includes(bottomLeft) && treePoses.includes(bottomRight)) {
                squares++;
            }
        }
    }

    return squares;
}

function p2(data: string[]) {
    const treePoses: [number, number][] = [];
    const treeSet = new Set<string>();
    for (let i = 0; i < data.length; i++) {
        for (let j = 0; j < data[i].length; j++) {
            if (data[i][j] === '#') {
                treeSet.add(`${i},${j}`);
                treePoses.push([i, j]);
            }
        }
    }

    const seen = new Set<string>();
    for (let i = 0; i < treePoses.length; i++) {
        const [y1, x1] = treePoses[i];
        for (let j = 0; j < treePoses.length; j++) {
            if (i === j) continue;

            const [y2, x2] = treePoses[j];

            const dx = x2 - x1;
            const dy = y2 - y1;

            const y3 = y2 + dx, x3 = x2 - dy;
            const y4 = y1 + dx, x4 = x1 - dy;

            if (treeSet.has(`${y3},${x3}`) && treeSet.has(`${y4},${x4}`)) {
                const square = `${[`${y1},${x1}`, `${y2},${x2}`, `${y3},${x3}`, `${y4},${x4}`].sort().join('|')}`;
                seen.add(square);
            }
        }
    }
    return seen.size;
}

const p1testCases: { data: string, expected: number }[] = [
    { data: '#...#\n.....\n.....\n.....\n#...#', expected: 1 },
    { data: '.#..#\n.....\n.....\n.#..#\n.....', expected: 1 },
    { data: '.....\n.....\n.##..\n.##..\n.....', expected: 1 },
    { data: '#.###\n.##.#\n##.##\n.#.#.\n.##.#', expected: 1 },
    { data: '#..#\n.##.\n.##.\n#..#', expected: 2 },
    { data: '#...#\n.....\n..#.#\n.....\n#.#.#', expected: 2 },
    { data: '#...#..\n.......\n..#...#\n.......\n#...#..\n.......\n..#...#', expected: 2 },
    { data: '.##..\n.##.#\n.....\n#.##.\n..##.', expected: 2 },
    { data: '#.#.#\n.....\n#.#.#\n.....\n#.#.#', expected: 5 },
    { data: '#####\n#####\n#####\n#####\n#####', expected: 30 },
    { data: '#.#\n#.#', expected: 0 },
    { data: '##\n##', expected: 1 },
    { data: '###\n###\n###', expected: 5 },
    { data: '.#.#.\n#.#.#\n.#.#.', expected: 1 },
    { data: '..#..\n.###.\n#####\n.###.\n..#..', expected: 5 },
    { data: '#', expected: 0 }
]

const p2testCases: { data: string, expected: number }[] = [
    { data: '#...#\n.....\n.....\n.....\n#...#', expected: 1 },
    { data: '.#...\n....#\n.....\n#....\n...#.', expected: 1 },
    { data: '..#..\n.....\n#...#\n.....\n..#..', expected: 1 },
    { data: '....#..\n.......\n#......\n.......\n......#\n.......\n..#....', expected: 1 },
    { data: '#..#..#\n.......\n.......\n#..#..#\n.......\n.......\n#..#..#', expected: 6 },
    { data: '#######\n#######\n#######\n#######\n#######\n#######\n#######', expected: 196 }
]


let p1success = true;
for (const t of p1testCases) {
    const result = p1(cleanData(t.data));
    if (result !== t.expected) {
        console.error(`${"=".repeat(20)}\nTestcase failed:\n${t.data}\n\nExpected: ${t.expected}\nReceived: ${result}\n${"=".repeat(20)}`);
        p1success = false;
    }
}

if (p1success) console.log(p1(cleanData(readFileSync(process.argv[2], 'utf8'))));

let p2success = true;
for (const t of p2testCases) {
    const result = p2(cleanData(t.data));
    if (result !== t.expected) {
        console.error(`${"=".repeat(20)}\nTestcase failed:\n${t.data}\n\nExpected: ${t.expected}\nReceived: ${result}\n${"=".repeat(20)}`);
        p2success = false;
    }
}


if (p2success) console.log(p2(cleanData(readFileSync(process.argv[2], 'utf8'))));