const fs = require("fs");
const input = fs.readFileSync("./inputday1.txt", "utf8").trim();
const ids = input ? input.split(/\s+/).map(Number) : [];
const freq = new Map();

for (const id of ids) {
  freq.set(id, (freq.get(id) ?? 0) + 1);
}

if (freq.size < 3) {
  throw new Error("at least 2 distinct ids are required");
}

const ranked = [...freq.entries()].sort((a, b) => {
  if (a[1] !== b[1]) {
    return a[1] - b[1];
  }
  return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0;
});

console.log((ranked[0][0] * ranked[1][0] * ranked[2][0]).toString());
