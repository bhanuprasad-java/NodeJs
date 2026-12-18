//! CallBack API : -- used to perform asynchronous operations in Node.js. methods present in this API

const fs = require("fs");

// TODO 1. mkdir() : -- used to create a new directory.

// ? Example 1:

// fs.mkdir("c:/NodeJS", (error) => {
//   if (error) {
//     console.log("Error Has Been Occured😒... ");
//     return;
//   }
//   console.log("Directory Created Successfully 😍...");
// });

// ? Example 2:
// fs.mkdir("c:/NodeJS/NodeJS1/NodeJS2", { recursive: true }, (error) => {
//   if (error) {
//     console.log("Error Has Been Occured😒... ");
//     return;
//   }
//   console.log("Directory Created Successfully 😍...");
// });

//? recursive : -- if the parent directory is not present then it will create the parent directory as well.

//TODO 2. readdir() : -- used to read the contents of a directory.

// ? Example 1:
// fs.readdir("c:/NodeJS", (error, Secsses) => {
//   if (error) {
//     console.log("Error Has Been Occured😒... ");
//     return;
//   }
//   console.log("Files in Directory:", Secsses);
// });

// ? Example 2:
// fs.readdir("c:/Goole", (error, Secsses) => {
//   if (error) {
//     console.log("Error Has Been Occured😒... ");
//     return;
//   }
//   console.log("Files in Directory:", Secsses);
// });

// TODO 3. rmdir() : -- used to remove a directory.

// ? Example 1:

// fs.rmdir("c:/NodeJS/NodeJS1", (error) => {
//   if (error) {
//     console.log("Error Has Been Occured😒... ");
//     return;
//   }
//   console.log("Directory Removed Successfully 😍...");
// });

// ? Example 2:

// fs.rmdir("c:/NodeJS/NodeJS1", { recursive: true }, (error) => {
//   if (error) {
//     console.log("Error Has Been Occured😒... ");
//     return;
//   }
//   console.log("Directory Removed Successfully 😍...");
// });

// ? recursive : true will not work in rmdir() method. becuse it is used to remove the directory only if it is empty. if the directory is not empty then it will throw an error.

// ? Example 3:
// for force we will use rm() insted of rmdir().

// fs.rm("c:/NodeJS/NodeJS1", { recursive: true, force: true }, (error) => {
//   if (error) {
//     console.log("Error Has Been Occured😒... ");
//     return;
//   }
//   console.log("Directory Removed Successfully 😍...");
// });

// ? force : true : -- if the directory is not empty then it will remove the directory and all its contents.
// ? we shold also chane the rmdir() -> rm() then Only it will work. becuse rmdir() is deprecated in Node.js v14.0.0 and above. so we should use rm() instead of rmdir().

// ? 4. WriteFile : Creates the file.

// fs.writeFile("main.py", "Print('Hello');", (error) => {
//   if (error) {
//     console.log(error);
//     return;
//   }
//   console.log("File Craeted Secessfully...");
// });

// ? 5. readFile() : Reads The inside File's data.

// fs.readFile("main.py", "utf-8", (error, result) => {
//   if (error) {
//     console.log(error);
//     return;
//   }
//   console.log(result);
// });

// ? 6.appendFile() : writes the data inside the file without removing the previous data.

// let program = `
// a = 10;
// b = 10;
// c = a+b;`;
// fs.appendFile("main.py", program, (error) => {
//   if (error) {
//     console.log(error);
//     return;
//   }
//   console.log("Program Written Secessfully...");
// });

// ? 7.copyFile() : copyes the one files data into Another file. if the copying  file is not presnt it will create the file.

// fs.copyFile("main.py", "add.py", (error) => {
//   if (error) {
//     console.log(error);
//     return;
//   }
//   console.log("The Data Copyed Secessfully...");
// });

// ? 8.start() :

// fs.start("main.py", (error, result) => {
//   if (error) {
//     console.log(error);
//     return;
//   }
//   console.log(result);
//   console.log(result.isDirectry());
//   console.log(result.isFile());
//   console.log(result.size);
//   console.log(result.birthtime());
//   console.log(result.mtime());
// });

// ? 9.unlink() : Delets the File .

// fs.unlink("add.py", (error) => {
//   if (error) {
//     console.log(error);
//     return;
//   }
//   console.log("The File Deleted Secessflly😍");
// });
