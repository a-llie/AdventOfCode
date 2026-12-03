import { readFileSync } from 'fs';

function findKs(startRange: string, endRange: string) {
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

function findDividers(num: string) {
    const dividers = [1];

    for (const d of [2, 3, 4, 5]) {
        if (num.length % d === 0) {
            dividers.push(d);
        }
    }

    return dividers.filter(x => x != num.length);
}


function findPossibleNumbers(startRange: string, endRange: string, k: number, p2: boolean = false) {

    if (!p2) {
        while (startRange.length % 2 == 1) {
            startRange = (Number(startRange) + 1).toString();
        }

        while (endRange.length % 2 == 1) {
            endRange = (Number(endRange) - 1).toString();
        }
    }

    const divider = p2? (Math.pow(10, k * startRange.length / k) - 1) / (Math.pow(10, k) - 1) : (Math.pow(10, k) + 1);

    const range1 = Number(startRange) / divider;
    const range2 = Number(endRange) / divider;

    const possibleNumbers = [];

    for (let i = Math.ceil(range1); i <= Math.floor(range2); i++) {
        possibleNumbers.push(i * divider);
    }

    return possibleNumbers;

};

const data = readFileSync(process.argv[2], 'utf8').split(",").map((x: string) => x.replaceAll(/\s+/g, "")).map((x: string) => x.split('-'));

function p1() {
    const culprits = [];
    for (const d of data) {
        const ks = findKs(d[0], d[1]);

        culprits.push(...ks.flatMap(k => findPossibleNumbers(d[0], d[1], k)));
    }

    return culprits.reduce((acc, val) => acc + Number(val), 0);

}

function p2() {
    const culprits = [];
    for (const d of data) {
        if (d[0].length != d[1].length) {
            const startRangeDividers = findDividers(d[0]);
            const endRangeDividers = findDividers(d[1]);

            let normalizer = (1 * Number(`1${'0'.repeat(d[0].length)}`)).toString();

            const startRangeUpper = (Number(normalizer) - 1).toString();
            const endRangeLower = normalizer;

            const rangeCulprits = [...startRangeDividers.flatMap(s => findPossibleNumbers(d[0], startRangeUpper, s, true)), ...endRangeDividers.flatMap(s => findPossibleNumbers(endRangeLower, d[1], s, true))]
            culprits.push(...new Set(rangeCulprits));

        } else {
            const dividers = findDividers(d[0]);
            const nums = [...(new Set(dividers.flatMap(s => findPossibleNumbers(d[0], d[1], s, true))))];
            culprits.push(...nums);


        }

    }
    return culprits.reduce((acc, val) => acc + Number(val), 0);
}


console.log(p1());
console.log(p2());