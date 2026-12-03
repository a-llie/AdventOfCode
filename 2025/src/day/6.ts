import { splitByLineBreak } from "../utils.js";

function setup(): { numbers: number[][]; operators: string[] } {
  const file: string[] = splitByLineBreak(process.argv[2]);

  const operators = file[file.length - 1]
    .split(/\s+/g)
    .map((op) => op.trim())
    .filter((op) => op !== "");

  const numbers = file.splice(0, file.length - 1); //

  console.log(numbers);

  return {
    numbers: numbers.map((nums) =>
      nums
        .split(/\s+/g)
        .filter((num) => num !== "")
        .map((num) => parseInt(num.trim()))
    ),
    operators,
  };
}

function p1(numbers: number[][], operators: string[]) {
  let count = 0;
  for (let j = 0; j < numbers[0].length; j++) {
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
      if (operators[j] === "+") {
        console.log(`${sum} + ${numbers[i][j]}`);
        sum += numbers[i][j];
      } else {
        if (i === 0) sum = 1;
        console.log(`${sum} * ${numbers[i][j]}`);
        sum *= numbers[i][j];
      }
    }
    count += sum;
  }

  return count;
}

const { numbers, operators } = setup();

console.log(numbers, operators);

console.time("part 1");
const part1 = p1(numbers, operators);
console.timeEnd("part 1");

console.log(part1);

// console.time("part 2");
// const part2 = p2(ranges);
// console.timeEnd("part 2");

// console.log(part2);
