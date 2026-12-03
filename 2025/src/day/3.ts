import { removeLineBreaks } from "../utils.js";

function setup(): string[] {
  const file: string[] = removeLineBreaks(process.argv[2]);
  return file;
}

interface Candidate {
  num: string;
  pos: number;
}

const sortCandiates = (str: string) => {
  return  str
    .split("")
    .map((char, i) => ({ num: char, pos: i }))
    .sort((a: Candidate, b: Candidate) => {
      if (b.num === a.num && b.pos > a.pos ) return -1;
      if (b.num === a.num && b.pos < a.pos ) return 1;
      return b.num > a.num ? 1 : -1;
    })


};

const findHighest = (cands: Candidate[], cutOff: number) => {
  return cands.find((cand) => cand.pos < cutOff) || { pos: -1, num: "-1" };
};

const filterOutExtra = (
  cands: Candidate[],
  cutOffPos: number,
) => {
  return cands.filter((cand) => cand.pos > cutOffPos );
};

function calculate(arr: string[], length: number) {
  let total = 0;

  for (let bank of arr) {
    let sortedCandidates = sortCandiates(bank);
    let cutOff = sortedCandidates.length - (length - 1);

    const foundNums = []; 

    for (let i = 0; i < length; i ++){ 
      const foundNum = findHighest(sortedCandidates, cutOff++); 
      foundNums.push(foundNum);
       sortedCandidates = filterOutExtra(sortedCandidates, foundNum.pos)
    }

    let joltage = foundNums.map(({num} ) =>num).join("");
    total += Number(joltage);
  }

  return total;
}


const arr = setup();


console.time('part 1'); 
const part1 = calculate(arr,2); 
console.timeEnd('part 1');

console.log(part1);


console.time('part 2');
const part2 = calculate(arr,12);
console.timeEnd('part 2'); 

console.log(part2);