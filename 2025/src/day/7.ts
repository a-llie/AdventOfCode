// not finished

import { readFileSync } from 'fs';


const data = readFileSync('4.txt', 'utf8').split("\n").map((x) => x.trim());

const splitterPoses: string[] = [];
for (let i = 0; i < data.length; i++) {
    for (let j = 0; j < data[i].length; j++) {
        if (data[i][j] === '^') {
            splitterPoses.push(`${i},${j}`);
        }
    }
}

const split = (pos: string) => {
    const i = Number(pos.split(',')[0]);
    const j = Number(pos.split(',')[1]);
    return [`${i},${j - 1}`, `${i},${j + 1}`];
}


const posX = (pos: string) => Number(pos.split(',')[1]);
const posY = (pos: string) => Number(pos.split(',')[0]);


const beams = new Set([`0,${data[0].indexOf('S')}`]);
let splits = 0;

const alreadySeen = new Set();

const rows: { [key: number]: number } = {};

while (beams.size) {
    for (const b of beams) {
        const splitPos = splitterPoses.find((pos) => posX(pos) === posX(b) && posY(pos) === posY(b));
        if (splitPos) {
            splits++;
            const s = split(splitPos);
            if (!alreadySeen.has(s[0])) {
                alreadySeen.add(s[0]);
                beams.add(s[0]);
            }
            if (!alreadySeen.has(s[1])) {
                alreadySeen.add(s[1]);
                beams.add(s[1]);
            }
            rows[posY(splitPos)] = (rows[posY(splitPos)] || 0) + 1;
            console.log(`${b} split at ${splitPos}, resulting in ${s[0]} and ${s[1]}`)
        } else if (posY(b) + 1 < data.length) {

            const nextBeam = `${posY(b) + 1},${posX(b)}`;
            beams.add(nextBeam);
            alreadySeen.add(nextBeam);
        }
        alreadySeen.add(b);
        beams.delete(b);
        console.log(beams);

    }
}


console.log(rows);

console.log(beams);
console.log(splits);
