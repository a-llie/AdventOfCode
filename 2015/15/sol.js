const fs = require('fs');
const itertools = require('itertools');

function ImportFile(fileName)
{
    let lines =  (fs.readFileSync(fileName, 'utf8')).split('\n'); 
    let data = new Object()
    for (const line of lines)
    {
        data[line.split(':')[0]] = new Object();
        for (const v of line.split(': ')[1].split(', '))
        {
            let x = v.split(' ')[0];
            let y = Number(v.split(' ')[1]);
            data[line.split(':')[0]][x] = y;
        }
    }

    console.log(data);
    return data;
}

function P1(data)
{
    let perms = itertools.combinations_with_replacement(Object.keys(data), 100);
    console.log(perms);
    // let keys = Object.keys(data);
    // let max = 0;
    // for (let i = 0; i < keys.length; i++)
    // {
    //     for (let j = i+1; j < keys.length; j++)
    //     {
    //         for (let k = 0; k < 101; k++)
    //         {
    //             let a = data[keys[i]];
    //             let b = data[keys[j]];

    //             let n = k;
    //             let m = 100 - k;
    //             console.log(`${n} ${keys[i]}`);
    //             console.log(a);
    //             console.log(`${m} ${keys[j]}`)
    //             console.log(b);
    //             let sums = new Array();
    //             for (const key of Object.keys(a).filter(x => x != 'calories'))
    //             {
                    
    //                 let t = (a[key] * n) + (b[key] * m);
    //                 console.log(`   ${key} ${n} * ${a[key]} + ${m} * ${b[key]} = ${t}`)
    //                 sums.push(t < 0 ? 0 : t);
    //             }
    //             //add up all amounts in sums
    //             if (sums.reduce((a,b) => a * b, 1) > max)
    //             {
    //                 max = sums.reduce((a,b) => a * b, 1);
    //             }
    //             console.log(`   ${sums} = ${sums.reduce((a,b) => a * b, 1)}`)
    //         }
    //     }
    // }
    // return max;
}

data = ImportFile('text.txt');
console.log(P1(data));
