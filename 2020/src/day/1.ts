import {splitByLineBreak } from "../utils.js";


//whatever the typescript version of the insult 'pythonic' is ... that's what this is 

const TARGET = 2020;

function setup() {
    const data = splitByLineBreak('./src/assets/1.txt');
    return data.map((x) => parseInt(x));
}

function part1(data: number[]) {

    const smallNums: number[] = [];
    const largeNums: number[] = [];

    for (const num of data) {
        if (num < TARGET / 2) {
            smallNums.push(num);
            continue;
        }
        largeNums.push(num);
    }
    
    for (const smallNum of smallNums) {
        const matchingNums = largeNums.filter((largeNum) => largeNum + smallNum == TARGET);

        if (matchingNums[0]) {
            return (smallNum * matchingNums[0]);
        }
    }

}

function part2(data: number[]) {

    const smallNums: number[] = [];
    const largeNums: number[] = [];

    for (const num of data) {
        if (num < TARGET / 2) {
            smallNums.push(num);
            continue;
        }
        largeNums.push(num);
    }

    for (const smallNum1 of smallNums) {
        for (const smallNum2 of smallNums)
        {
            const matchingNums = data.filter((largeNum) => largeNum + smallNum2 + smallNum1 == TARGET && smallNum2 !== smallNum1);

            if (matchingNums[0]) {
                return (smallNum1 * smallNum2 * matchingNums[0]);
            }
        }

    }
}

const data = setup();
console.log(part1(data));
console.log(part2(data));




