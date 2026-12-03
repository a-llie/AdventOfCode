const fs = require('fs');

//borrowed this
class Queue {
  constructor() {
    this.items = {};
    this.headIndex = 0;
    this.tailIndex = 0;
  }

  enqueue(item) {
    this.items[this.tailIndex] = item;
    this.tailIndex++;
  }

  includes(item) {
    for (let i = this.headIndex; i < this.tailIndex; i++) {
      if (this.items[i] === item) return true;
    }
    return false;
  
  }

  dequeue() {
    this.#validate() // validate if not empty
    const item = this.items[this.headIndex];
    delete this.items[this.headIndex];
    this.headIndex++;
    return item;
  }

  peek() {
    this.#validate() // validate if not empty
    return this.items[this.headIndex];
  }

  #validate() { // validation logic
    if (this.headIndex === this.tailIndex) { 
      throw new Error('Cannot perform operation on an empty queue')
    }
  }

  get length() {
    return this.tailIndex - this.headIndex;
  }
}

const queue = new Queue();

function ImportFile(fileName)
{
    var file = fs.readFileSync(fileName, 'utf8');
    var lines = file.split("\n");
    var data = new Object();

    data.needs_visited = new Set();

    for (let i = 0; i < lines.length; i++) {
      for (let j = 0; j < lines[i].length; j++) {
        if (lines[i][j] === '\r') continue;
        data[i + "," + j] = {up : [], down : [], left : [], right : []};
        for (let k = i +1; k < i + 4 && k < lines.length; k++)
        {
          if ( k === i + 1) data[i + "," + j].down.push([k+ ","+j, parseInt(lines[k][j])]);
          else data[i + "," + j].down.push([k+ ","+j, parseInt(lines[k][j]) + parseInt(data[i + "," + j].down[data[i + "," + j].down.length - 1][1])]);

          data.needs_visited.add([[i + "," + j], [k+ ","+j]]);
        }
        
        for (let k = i -1; k > i - 4 && k >= 0; k--)
        {
          if ( k === i - 1) data[i + "," + j].up.push([k+ ","+j, parseInt(lines[k][j])]);
          else data[i + "," + j].up.push([k+ ","+j, parseInt(lines[k][j]) + parseInt(data[i + "," + j].up[data[i + "," + j].up.length - 1][1])]);

          data.needs_visited.add([[i + "," + j], [k+ ","+j]]);
        }

        for (let k = j +1; k < j + 4 && k < lines[i].length-1; k++)
        {
          if ( k === j + 1) data[i + "," + j].right.push([i+ ","+k, parseInt(lines[i][k])]);
          else data[i + "," + j].right.push([i+ ","+k, parseInt(lines[i][k]) + parseInt(data[i + "," + j].right[data[i + "," + j].right.length - 1][1])]);

          data.needs_visited.add([[i + "," + j], [i+ ","+k]]);
        }

        for (let k = j -1; k > j - 4 && k >= 0; k--)
        {
          if ( k === j - 1) data[i + "," + j].left.push([i+ ","+k, parseInt(lines[i][k])]);
          else data[i + "," + j].left.push([i+ ","+k, parseInt(lines[i][k]) + parseInt(data[i + "," + j].left[data[i + "," + j].left.length - 1][1])]);

          data.needs_visited.add([[i + "," + j], [i+ ","+k]]);
        }
        console.log(i + "," + j)
        console.log(data[i + "," + j]);

        data.x = j;
      }
      data.y = i;
    }
    data.start = [0 + "," + 0, + lines[0][0]];
    data.sums = new Object();
    return data;   

}

function Part1(data, max)
{
  return "Part 1: TODO";

}

function Part2(data, max)
{
  return "Part 2: TODO";
}

let data = ImportFile("text.txt");
console.log(Part1(data, 64));
console.log(Part2(data,26501365));