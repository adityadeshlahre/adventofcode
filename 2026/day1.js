const fs = require("fs");
const input = fs.readFileSync('./inputday1.txt', "utf8").trim();
const ids = input ? input.split(/\s+/).map(Number) : [];
const freq = new Map();

for (const id of ids) {
  freq.set(id, (freq.get(id) ?? 0) + 1);
}

if (freq.size < 3) {
  throw new Error("at least 2 distinct ids are required");
}

const topThree = [...freq.entries()]
  .sort((a, b) => b[1] - a[1] || a[0] - b[0])
  .slice(0, 3);

console.log(topThree.reduce((product, [id]) => product * id, 1));
