import { create } from "domain";
import { readFile } from "../utils.js";
import { exit } from "process";

function setup(): { rules: string[], updates: string[] } {
    const data = readFile('src/assets/5.txt').split("\r\n");
    const rules: string[] = data.filter((d) => d.includes("|"));
    const updates: string[] = data.filter((d) => !d.includes("|") && d.length > 0);
    return { rules, updates };
}


function createRuleMap(rules: string[]): { [key: string]:  string[] } {
    const ruleMap: { [key: string]: string[] } = {};

    

    for (const rule of rules) {
        const splitRule: string[] = rule.split("|");
        const key: string = splitRule[0];
        const value: string = splitRule[1];

        if (!ruleMap[key]) {
            ruleMap[key] = [];
        }
        ruleMap[key].push(value);


    }

    return ruleMap;
}

function validRow(ruleMap: {[key: string]: string[];}, update: string[]) : boolean {
    for (const ruleKey of Object.keys(ruleMap)) {
        if (update.includes(ruleKey)) {

            for (const ruleVal of ruleMap[ruleKey]) {
                if (update.includes(ruleVal) && update.indexOf(ruleKey) > update.indexOf(ruleVal)) {
                    return false;
                }
            }
        }
    }

    return true;
}

function problem(rules: string[], updates: string[]): { part1count: number, part2count: number } {
    const ruleMap = createRuleMap(rules);
    const updatesGrid = updates.map((update) => update.split(","));
    const invalidUpdates = [];
    let part1count = 0;
    for (const update of updatesGrid) {
        let validUpdate = true;

        validUpdate =  validRow(ruleMap, update);
        
        if (validUpdate) {
            part1count += parseInt(update[Math.floor(update.length / 2)]);
        } else {
            invalidUpdates.push(update);
        }
    }

    const part2count = part2(ruleMap, invalidUpdates);
    return { part1count, part2count };
}


function part2(ruleMap:  { [key: string]:  string[] }, invalidUpdates: string[][]) {

    let count = 0; 

    for (let update of invalidUpdates)
    {
        let i = 0; 
        while (!validRow(ruleMap, update)){
            for (const ruleKey of update)
            {
                if (ruleMap[ruleKey]){
                    let sortedUpdate = JSON.parse(JSON.stringify(update)); 

                        for (const ruleVal of ruleMap[ruleKey]) {
                            if (sortedUpdate.includes(ruleVal) && sortedUpdate.indexOf(ruleKey) > sortedUpdate.indexOf(ruleVal)) {
                                sortedUpdate.splice(sortedUpdate.indexOf(ruleKey), 1); 
                                const insertionPos = sortedUpdate.indexOf(ruleVal) === 0? sortedUpdate.indexOf(ruleVal) : sortedUpdate.indexOf(ruleVal)-1;
                                sortedUpdate.splice(insertionPos, 0, ruleKey); 
                            }
                        }
                        update = sortedUpdate;
                    }
                }
        }
        count += parseInt(update[Math.floor(update.length / 2)]);
    }
    return count;
}



const { rules, updates } = setup();
console.log(problem(rules, updates));




