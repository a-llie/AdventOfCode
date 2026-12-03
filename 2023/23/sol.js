/* 
This program is not fast,
nor is it space efficient,
truly a work of art
*/

/* for this to be fast, I need to implement distance between corners, 
track which corners have been visited, and which corners are available to visit
then add the distance to the sum, and remove the corner from the available list*/

const fs = require('fs');

function ImportFile(fileName)
{
    var file = fs.readFileSync(fileName, 'utf8');
    var lines = file.split("\n");
    var data = new Object();

    data.sums = new Array();
    data.nodes = new Object();
    for (let i = 0; i < lines.length; i++) {
      for (let j = 0; j < lines[i].length; j++) {
        if (i === 0 && lines[i][j] === ".") data.start = [i,j].toString();
        if (i === lines.length-1 && lines[i][j] === ".") data.end = [i,j].toString();
        if (lines[i][j] === '\r') continue;
        if (lines[i][j] === "#") continue;
        data.nodes[i + "," + j] = { neighbours : [], visited : false };
        if (j !== lines[i].length-1 && lines[i][j+1]&& lines[i][j+1] !== "#") data.nodes[i + "," + j].neighbours.push([i,j+1].toString());
        if (j !==0 && lines[i][j-1] !== "#") data.nodes[i + "," + j].neighbours.push([i,j-1].toString());

        if (i !==0 && lines[i-1][j] !== "#") data.nodes[i + "," + j].neighbours.push([i-1,j].toString());
        if (i !== lines.length-1 && lines[i+1][j] !== "#") data.nodes[i + "," + j].neighbours.push([i+1,j].toString());


      }
    }

    data.forks = new Object();
    data.lines = lines;
    return data;   
}

function Part1(data)
{
  for (let i = 0; i < data.nodes[data.start].neighbours.length; i ++)
  {
    data.nodes[data.nodes[data.start].neighbours[i]].neighbours = data.nodes[data.nodes[data.start].neighbours[i]].neighbours.filter(x => x !== data.start);
  }
  data.nodes[data.start].visited = true;
  Walk_V2(data.nodes, '1,1', 1, true,data,  data.start);

  return (Math.max(...data.sums));
}

function Part2(data)
{
  data.sums = new Array();
  Walk_V2(data.nodes, '1,1', 1, false,data,  data.start);

  return (Math.max(...data.sums));
}



function Walk_V2(data, start, sum, p1, d)
{
  let visited = JSON.parse(JSON.stringify(data));
  let node = visited[start];
  let curr_coord = start.split(",").map(x => parseInt(x));

  node.neighbours = node.neighbours.filter(x => !visited[x].visited);
  node.visited = true;

  if (start === d.end)
  {
    d.sums.push(sum);
    d.sums.sort((a,b) => b-a);
    console.log(d.sums.slice(0,5), "(", d.sums.length, ")");
    return;
  }
  while (node.neighbours.length === 1)
  {
    sum += 1;
    curr_coord = node.neighbours[0].split(",").map(x => parseInt(x));
    let next_node = visited[node.neighbours[0]];

    next_node.neighbours = next_node.neighbours.filter(x => !visited[x].visited);
    
        //remove all ways we shouldn't go
    let n = new Array();
    let lines_at_self = d.lines[curr_coord[0]][curr_coord[1]];
    if (lines_at_self === ">" && p1)
    {
      if (next_node.neighbours.includes([curr_coord[0],curr_coord[1]+1].toString())) n.push([curr_coord[0],curr_coord[1]+1].toString());
    } 
    else if (lines_at_self === "v" && p1)
    {
      if (next_node.neighbours.includes([curr_coord[0]+1,curr_coord[1]].toString())) n.push([curr_coord[0]+1,curr_coord[1]].toString());
    }
    else 
    {
      for (let i = 0; i < next_node.neighbours.length; i++)
      {
        let element = next_node.neighbours[i];
        n.push(element);
      }
    }
    
    next_node.neighbours = n;
    next_node.visited = true;
    node = next_node;
  }  

  if (curr_coord.toString() === d.end)
  {
    d.sums.push(sum);
    d.sums.sort((a,b) => b-a);
    console.log(d.sums.slice(0,5), "(", d.sums.length, ")");
    return;
  } 

  //remove all ways we shouldn't go
  node.neighbours = node.neighbours.filter(x => !visited[x].visited);
  let ns = new Array();

  let las = d.lines[curr_coord[0]][curr_coord[1]];
  if (las === ">" && p1) 
  {
    if (node.neighbours.includes([curr_coord[0],curr_coord[1]+1].toString())) ns.push([curr_coord[0],curr_coord[1]+1].toString());
  }
  else if (las === "v" && p1) 
  {
    if (node.neighbours.includes([curr_coord[0]+1,curr_coord[1]].toString())) ns.push([curr_coord[0]+1,curr_coord[1]].toString());
  }
  else 
  {
    for (let i = 0; i < node.neighbours.length; i++)
    {
      let element = node.neighbours[i];
      ns.push(element);
    }
  }

  node.neighbours = ns;

  for (let i = 0; i < node.neighbours.length; i++)
  {
    Walk_V2(visited, node.neighbours[i], sum+1, p1,d);
  }
}


let data = ImportFile("text.txt");

console.log(Part1(data));
console.log(Part2(data));