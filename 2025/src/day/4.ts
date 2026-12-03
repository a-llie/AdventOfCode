import { removeLineBreaks, stirngArrayToCharArray } from "../utils.js";

function setup(): string[] {
  const file: string[] = removeLineBreaks(process.argv[2]);

  return file;
}

function surroundedByLessThan4(arr: string[], x: number, y: number) {
  const leftEdge = x === 0;

  const rightEdge = x === arr[y].length - 1;

  const topEdge = y === 0;

  const bottomEdge = y === arr.length - 1;

  const leftEmpty = leftEdge || arr[y][x - 1] === ".";

  const rightEmpty = rightEdge || arr[y][x + 1] === ".";

  const upEmpty = topEdge || arr[y - 1][x] === ".";

  const downEmpty = bottomEdge || arr[y + 1][x] === ".";

  const upLeftEmpty = leftEdge || topEdge || arr[y - 1][x - 1] === ".";

  const upRightEmpty = rightEdge || topEdge || arr[y - 1][x + 1] === ".";

  const downLeftEmpty = bottomEdge || leftEdge || arr[y + 1][x - 1] === ".";

  const downRightEmpty =
    bottomEdge || rightEdge || arr[y + 1][x + 1] === ".";

  const accessible =
    [
      leftEmpty,
      rightEmpty,
      upEmpty,
      downEmpty,
      upLeftEmpty,
      downLeftEmpty,
      upRightEmpty,
      downRightEmpty,
    ].filter(Boolean).length > 4;
  return accessible ? 1 : 0;
}

function p1(arr: string[]) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr[i].length; j++) {
      if (arr[i][j] === "@") count += surroundedByLessThan4(arr, j, i);
    }
  }

  return count;
}

function p2(arr: string[]) {
  let count = 0;
  let posToRemove = [];

  while (true) {
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr[i].length; j++) {
        const remove = arr[i][j] === "@" ? surroundedByLessThan4(arr, j, i) : 0;

        if (remove === 1) {
          count++;
          posToRemove.push([i, j]);
        }
      }
    }
    if (posToRemove.length > 0) {
      for (let i = 0; i < posToRemove.length; i++) {
        const charArr = arr[posToRemove[i][0]].split("");
        charArr[posToRemove[i][1]] = ".";
        arr[posToRemove[i][0]] = charArr.join("");
      }
      posToRemove = [];
    } else {
      break;
    }
  }

  return count;
}

const arr = setup();

console.time("part 1");
const part1 = p1(arr);
console.timeEnd("part 1");

console.log(part1);

console.time("part 2");
const part2 = p2(arr);
console.timeEnd("part 2");

console.log(part2);
