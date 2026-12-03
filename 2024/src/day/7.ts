import { splitByLineBreak } from "../utils.js";

function setup() {
    const data = splitByLineBreak('src/assets/7.txt').map((line) => line.split(": "));

    const map: { [key: number]: number[] } = {};
    const sizes: { [key: number]: number[][] } = {};
    for (const nums of data) {
        const vals = nums[1].split(" ");
        const key = parseInt(nums[0]);
        map[key] = [];

        for (let i = 0; i < vals.length; i++) {
            map[key].push(parseInt(vals[i]));
        }

        if (!sizes[vals.length]) {
            sizes[vals.length] = [];
        }
        sizes[vals.length].push([parseInt(nums[0]), ...nums[1].split(" ").map((num) => parseInt(num))]);

    }
    return sizes;
}

function problem(data: { [key: number]: number[][] }, charArr: string[], part1: boolean = true): number {
    let matchCount: number = 0;
    const unmatchedSeries: { [key: number]: number[][] } = {};

    for (const sizeKey of Object.keys(data)) {
        const numOps = parseInt(sizeKey) - 1;
        const arr = generateCombinations(numOps, charArr);

        for (let numbers of data[parseInt(sizeKey)]) {
            if (!numbers.length) continue;
            const expectedTotal = numbers[0];
            const alreadyTried: string[][] = [];

            for (const pe of arr) {
                let seenAtAll = false;

                if (!numbers.length) break;
                for (const a of alreadyTried) {
                    let seenThisOne = true;
                    for (let j = 0; j < a.length; j++) {

                        if (a[j] !== pe[j]) {
                            seenThisOne = false;
                            break;
                        }
                    }
                    if (seenThisOne) {
                        seenAtAll = true;
                        break;
                    }
                }

                if (seenAtAll) continue;

                const equationSoFar: string[] = [];
                let total = numbers[1];
                for (let j = 0; j < pe.length; j++) {
                    if (pe[j] === '+') {
                        total = total + numbers[j + 2];
                    } else if (pe[j] === '*') {
                        total = total * numbers[j + 2];
                    } else {
                        total = parseInt(`${total}${numbers[j + 2]}`);
                    }
                    equationSoFar.push(pe[j]);

                    if (total > expectedTotal) {
                        alreadyTried.push(equationSoFar);
                        break;
                    }
                }

                if (total === expectedTotal) {
                    matchCount = matchCount + expectedTotal;
                    numbers = [];
                    data[parseInt(sizeKey)][data[parseInt(sizeKey)].indexOf(numbers)] = [];
                    break;
                }
            }
            if (part1 && numbers.length) {
                if (!unmatchedSeries[parseInt(sizeKey)]) {
                    unmatchedSeries[parseInt(sizeKey)] = [];
                }
                unmatchedSeries[parseInt(sizeKey)].push(numbers);
            }
        }
    }


    if (part1) 
    {
        console.log(matchCount);
        console.log(problem(unmatchedSeries, ['+', '*', '|'], false) + matchCount); 
    }
    return matchCount;

}

function generateCombinations(n: number, chars: string[]): string[] {
    const result: string[] = [];

    function helper(currentCombination: string) {
        if (currentCombination.length >= n) {
            result.push(currentCombination);
            return;
        }

        for (let i = 0; i < chars.length; i++) {
            helper(currentCombination + chars[i]);
        }
    }

    helper('');
    return result;
}

const data = setup();
problem(data, ['+', '*'])




