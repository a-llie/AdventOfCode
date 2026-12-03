import { writeFileSync } from "fs";
import { splitByLineBreak } from "../utils.js";
import readline from 'readline';


const blankSpace = " ";
const X = 101;
const Y = 103;

const P1_SECONDS = 100;

function setup(): { position: { x: number, y: number }, velocity: { x: number, y: number } }[] {

    let largestX = 0;
    let largestY = 0;
    const data = splitByLineBreak('./src/assets/14.txt').map((d) => {
        const posVal = d.split(" ");
        const position = posVal[0].split("=")[1].split(",").map((num) => parseInt(num));
        const velocity = posVal[1].split("=")[1].split(",").map((num) => parseInt(num));
        const robot = { position: { y: position[1], x: position[0] }, velocity: { y: velocity[1], x: velocity[0] } };
        if (robot.position.x > largestX) largestX = robot.position.x;
        if (robot.position.y > largestY) largestY = robot.position.y;
        return robot;
    }
    );

    return data;
}


function drawGrid(data: { position: { x: number, y: number }, velocity: { x: number, y: number } }[], print: { drawConsole: boolean, drawFile: boolean } = { drawConsole: false, drawFile: false }) {
    let grid: string[][] = [];
    const { drawConsole, drawFile } = print;

    for (let i = 0; i < Y; i++) {
        grid.push(new Array<string>(X).fill(blankSpace));
    }

    for (const robot of data) {
        if (grid[robot.position.y][robot.position.x] === blankSpace) {
            grid[robot.position.y][robot.position.x] = '1';
        } else {
            grid[robot.position.y][robot.position.x] = (parseInt(grid[robot.position.y][robot.position.x]) + 1).toString();
        }
    }

    if (drawConsole) {
        for (let i = 0; i < Y; i++) {
            console.log(grid[i].join(''));
        }
    }

    if (drawFile) {
        let textGrid = grid.map((line) => line.join(''));
        writeFileSync('grid.txt', textGrid.join("\n"));
    }


    return grid;
}

function moveRobots(data: { position: { x: number, y: number }, velocity: { x: number, y: number } }[]) {
    for (const robot of data) {
        let initialRobot = JSON.parse(JSON.stringify(robot));
        let newX = robot.position.x + robot.velocity.x;
        let newY = robot.position.y + robot.velocity.y;

        if (newX >= X) {
            newX = newX - X;
        } else if (newX < 0) {

            newX = ((X + robot.velocity.x) + robot.position.x);
        }
        if (newY >= Y) {
            newY = newY - Y;
        } else if (newY < 0) {
            newY = ((Y + robot.velocity.y) + robot.position.y);
        }
        robot.position.x = newX;
        robot.position.y = newY;

    }
}


function part1(data: { position: { x: number, y: number }, velocity: { x: number, y: number } }[]) {
    // let grid = drawGrid(data);
    for (let i = 0; i < P1_SECONDS; i++) {
        moveRobots(data);
    }

    const grid = drawGrid(data);

    let middleX = Math.ceil(X / 2);
    let middleY = Math.ceil(Y / 2);


    let q1Count = 0;
    let q2Count = 0;
    let q3Count = 0;
    let q4Count = 0;

    let currYSide = 1;

    for (let i = 0; i < Y; i++) {
        let currXSide = 1;
        if (i === middleY - 1) {
            currYSide += 1;
            continue;
        }

        // console.log(`Y: ${currYSide}`);

        for (let j = 0; j < X; j++) {
            if (j === middleX - 1) {
                currXSide += 1;
                continue;
            }
            // console.log(`   X: ${currXSide}`);

            let char = grid[i][j];
            if (char === blankSpace) continue;

            switch (currYSide) {
                case 1:
                    switch (currXSide) {
                        case 1:
                            q1Count += parseInt(grid[i][j]);
                            break;
                        case 2:
                            q2Count += parseInt(grid[i][j]);
                            break;
                    }
                    break;
                case 2:
                    switch (currXSide) {
                        case 1:
                            q3Count += parseInt(grid[i][j]);
                            break;
                        case 2:
                            q4Count += parseInt(grid[i][j]);
                            break;
                    }
                    break;
                default:
                    break;
            }

        }
    }

    return q1Count * q2Count * q3Count * q4Count;
}


function part2(data: { position: { x: number, y: number }, velocity: { x: number, y: number } }[]) {

    // not the optimal way to do this - but if I wanted to write optimal code, I'd go to work
    // better solution would be to detect cycles by comparing offsets 
    let h = 1;
    while (true) {
        moveRobots(data);
        const grid = drawGrid(data, { drawConsole: false, drawFile: true });


        for (let i = 0; i < grid.length - 4; i++) {
            const strs = [];

            for (let j = 0; j < 4; j++) {
                strs.push(grid[i + j].join(''));
            }

            if (strs[3].includes('1111111') && strs[2].includes('11111')  && strs[1].includes('111') && strs[0].includes('1')) { // make use of short circuiting by checking for least likely truth first
                return h + P1_SECONDS; // +P1_seconds since the data was altered that many times in part 1 
            }
        }
        h++;
    }
}



const data = setup();
drawGrid(data);

console.log(part1(data));
console.log(part2(data));




