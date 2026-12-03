import { readFileSync } from 'fs';

const wayMap: { [key: string]: number } = {
    'r': 1,
    'o': 2,
    'y': 3,
    'g': 4,
    'b': 5,
    'v': 6
};

const data = readFileSync(process.argv[2], 'utf8').split("\n").map((x) => x.trim()).toString();

function distanceTo(currPos: string, dest: string) {
    if (currPos === dest) {
        return 6;
    } else if (wayMap[currPos] > wayMap[dest]) {
        return 6 + (wayMap[dest]) - wayMap[currPos];
    }
    else {
        return (wayMap[dest] - wayMap[currPos]);
    }
};

function p1(data: string) {
    let currPos = 'r';
    let movement = 0;

    for (const dest of data) {
        movement += distanceTo(currPos, dest);
        currPos = dest;
    }

    return movement;
}

function p2() {
    let path = data;
    let order = 'roygbv';
    let constructedPath = '';

    let currPos = 'r';
    let mostEfficientMove = order[0];

    while (path.length > 0) {
        if (path.indexOf(mostEfficientMove) !== -1) {
            constructedPath += mostEfficientMove;
            path = path.replace(mostEfficientMove, '');
            currPos = mostEfficientMove;
        } else {
            mostEfficientMove = order[order.indexOf(mostEfficientMove) - 1] || order[order.length - 1];
        }
    }
    return p1(constructedPath);
}

console.log(p1(data));
console.log(p2());
