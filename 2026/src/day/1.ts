import { readFileSync } from 'fs';


const data = readFileSync(process.argv[2], 'utf8').split(/\r\n|\r|\n/g);

const map: { [key: string]: number } = {};


for (const d of data) {
    map[d] = (map[d] || 0) + 1;
}

let tuples: [string, number][] = [];

for (const k of Object.keys(map)) {
    tuples.push([k, map[k]]);
}

tuples = tuples.sort((a, b) => { return b[1] - a[1]; });

const result1 = Number(tuples[0][0]) * Number(tuples[1][0]) * Number(tuples[2][0]);
console.log(result1);

const tuplesLen = tuples.length;

const result2 = Number(tuples[tuplesLen - 3][0]) * Number(tuples[tuplesLen - 2][0]) * Number(tuples[tuplesLen - 1][0]);
console.log(result2);