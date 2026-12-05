// node add.cjs file.js  -> testleri run-tests.cjs'e ekler
const fs = require("fs"); const f = __dirname + "/run-tests.cjs"; let s = fs.readFileSync(f, "utf8");
const add = fs.readFileSync(process.argv[2], "utf8").trimEnd();
s = s.replace("  // @tests-end", () => add + "\n  // @tests-end"); fs.writeFileSync(f, s);
