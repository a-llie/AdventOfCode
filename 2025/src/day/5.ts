import { removeLineBreaks } from "../utils.js";

function mergeRanges(range1: number[], range2: number[]): number[][] {
  const firstStart = range1[0];
  const firstEnd = range1[1];

  const secondStart = range2[0];
  const secondEnd = range2[1];

  if (firstStart <= secondStart && firstEnd >= secondEnd) return [range1];

  if (firstEnd >= secondStart && firstEnd <= secondEnd)
    return [[range1[0], range2[1]]];

  return [range1, range2];
}

function setup(): { ranges: number[][]; ingredients: number[] } {
  const file: string[] = removeLineBreaks(process.argv[2]);

  const arr1 = file.filter((line) => line.includes("-"));

  const arr2 = file
    .filter((line) => !line.includes("-"))
    .map((ing) => parseInt(ing));

  let ranges = arr1
    .map((range) => [
      parseInt(range.split("-")[0]),
      parseInt(range.split("-")[1]),
    ])
    .sort((a, b) => (a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]) ? -1 : 1));

  let mergeHappened = true;
  let mergedRanges = [];

  while (mergeHappened) {
    mergeHappened = false;
    for (let i = 0; i < ranges.length; i++) {
      let merged = mergeRanges(ranges[i], ranges[i + 1] || []);
      mergedRanges.push(merged[0]);

      if (merged.length === 1) {
        mergeHappened = true;
        i++;
      }
    }
    if (mergeHappened) {
      ranges = mergedRanges;
      mergedRanges = [];
    }
  }

  return { ranges, ingredients: arr2 };
}

function p1(ranges: number[][], ingredients: number[]) {
  let count = 0;

  for (const ing of ingredients) {
    let left = true;
    let right = true;
    let pos = Math.floor(ranges.length / 2);
    while (pos >= 0 && pos <= ranges.length - 1) {
      if (ing >= ranges[pos][0] && ing <= ranges[pos][1]) {
        count++;
        break;
      } else if (ing < ranges[pos][0] && left) {
        right = false;
        pos--;
      } else if (ing > ranges[pos][1] && right) {
        left = false;
        pos++;
      } else {
        break;
      }
    }
  }

  return count;
}

function p2(ranges: number[][]) {
  let count = 0;

  for (const range of ranges) {
    count += range[1] - range[0] + 1;
  }

  return count;
}

const { ranges, ingredients } = setup();

console.time("part 1");
const part1 = p1(ranges, ingredients);
console.timeEnd("part 1");

console.log(part1);

console.time("part 2");
const part2 = p2(ranges);
console.timeEnd("part 2");

console.log(part2);
