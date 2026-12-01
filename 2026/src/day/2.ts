import { readFileSync } from 'fs';


function findKs(startRange: string, endRange: string) {
    // start range is 3 digits, end range is 4 digits

    if (startRange.length > endRange.length) {
        return [];
    }

    const ks = []
    if (startRange.length % 2 == 0) {
        ks.push(startRange.length / 2);
    } else if (startRange.length < endRange.length) {
        ks.push((startRange.length + 1) / 2);
    }

    if (startRange.length === endRange.length || startRange.length + 1 === endRange.length) {
        return ks;
    }

    if (endRange.length % 2 == 0) {
        ks.push(endRange.length);
    } else {
        ks.push(endRange.length - 1);
    }
    return ks;
}


function findPossibleNumbers(startRange: string, endRange: string, k: number) {
    while (startRange.length % 2 == 1) {
        startRange = (Number(startRange) + 1).toString();
    }

    while (endRange.length % 2 == 1) {
        endRange = (Number(endRange) - 1).toString();
    }
    const divider = (Math.pow(10, k) + 1);

    const range1 = Number(startRange) / divider;
    const range2 = Number(endRange) / divider;


    console.log(range1, range2);



    const possibleNumbers = [];

    for (let i = Math.ceil(range1); i <= Math.floor(range2); i++) {
        possibleNumbers.push(i * divider);
    }

    return possibleNumbers;

};

const data = readFileSync('2.txt', 'utf8').split(",").map((x) => x.split('-'));
const culprits = [];
for (const d of data) {
    const ks = findKs(d[0], d[1]);

    culprits.push(...ks.flatMap(k => findPossibleNumbers(d[0], d[1], k)));
    console.log(d[0], d[1], ks, ks.flatMap(k => findPossibleNumbers(d[0], d[1], k)));
}

console.log(culprits.reduce((acc, val) => acc + Number(val), 0));
