import { readFile } from "../utils.js";

function setup() {
    const data = readFile('./src/assets/11.txt').split(" ");

    const dataMap: { [key: string]: number } = {};

    for (const number of data) {
        if (!dataMap[number]) {
            dataMap[number] = 0;
        }
        dataMap[number]++;
    }
    return dataMap;
}

function problem(data: { [key: string]: number }, times: number) {
    return blink(data, times);
}

function blink(data: { [key: string]: number }, times: number): number {
    if (times === 0) {
        return Object.values(data).reduce((acc, val) => acc += val);
    }

    const newMap: { [key: string]: number } = {};
    for (const number of Object.keys(data)) {
        if (number === '0') {
            if (!newMap['1']) newMap['1'] = 0;
            newMap['1'] += data[number];
        } else if (number.length % 2 === 0) {
            let str1 = parseInt(number.substring(0, number.length / 2)).toString();
            let str2 = parseInt(number.substring(number.length / 2, number.length)).toString();

            if (!newMap[str1]) newMap[str1] = 0;
            if (!newMap[str2]) newMap[str2] = 0;

            newMap[str1] += data[number];
            newMap[str2] += data[number];
        } else {
            const val = (parseInt(number) * 2024).toString();
            if (!newMap[val]) newMap[val] = 0;
            newMap[val] += data[number];
        }
    }
    return blink(newMap, times - 1);
}

const data = setup();

console.log(problem(data,25));
console.log(problem(data,75));



