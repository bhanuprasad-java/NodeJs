import fs from "fs";

// ! Blocking Code (Syncronus)
// console.log("Start");
// let data = fs.readFileSync("./text.txt", "utf-8");
// console.log(data);
// console.log("End");

// ! Non-Blocking Code (Asyncronus)
console.log("Start");
let raed = fs.readFile("./text.txt", "utf-8", (err, res) => {
  err ? console.log(err) : console.log(res);
});

console.log(read);
console.log("End");
