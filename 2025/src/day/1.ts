import { removeLineBreaks } from "../utils.js";


// day one took me forever for some reasn
// ended up brute forcing part 2 and I hate it 

function setup(): number[] {
  // array of L# or R#
  const file: string[] = removeLineBreaks(process.argv[2]);

  const sequence: number[] = [];

  file.forEach((direction) => {
    direction = direction.replace("L", "-").replace("R", "");
    sequence.push(parseInt(direction));
  });

  console.log();
  return sequence;
}

function part1(arr: number[]) {
  let total = 50;
  let zeroCount = 0;

  for (const num of arr) {
    let trueTotal = total + num;

    while (trueTotal > 99) {
      trueTotal = trueTotal - 100;
    }
    while (trueTotal < 0) {
      trueTotal = 100 + trueTotal;
    }

    total = trueTotal;

    if (total === 0) {
      zeroCount++;
    }
  }
  return zeroCount;
}

function part2(arr: number[]) {

  let total = 50;
  let zeroCount = 0;

  for (const num of arr) {
    if (num < 0) {
      for (let i = 0; i > num; i--) {
        total -= 1;
        if (total === 0) {
          zeroCount++;
        }
        if (total < 0) total = 99;
      }
    }
    if (num > 0) {
      for (let i = 0; i < num; i++) {
        total += 1;

        if (total > 99) total = 0;
                if (total === 0) {
          zeroCount++;

        }
      }
    }
  }


  return zeroCount;
}

const arr = setup();
 
console.log(part1(arr));
console.log(part2(arr));