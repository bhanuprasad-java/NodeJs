//! Syncronous API : -- In this API, the code will be executed line by line. (like : e:/private/girlfriend/photos)

const fs = require("fs");

//? 1. mkdirSync() : -- used to create a new directory. (like : e:/private/girlfriend/photos)

mkdirSync("SecretFolder"); // used to create a new directory in the current working directory.
mkdirSync("innerFolder"); // used to create a new directory in the current working directory.

// fs.mkdir("C:/Users/bhanu/OneDrive/Desktop/JvaFileHandling/NodeJS")
// fs.mkdir("C:/Users/bhanu/OneDrive/Desktop/JvaFileHandling/NodeJS/NodeJS1/NodeJS2",{recursive: true})
//* recursive : -- if the parent directory is not present then it will create the parent directory as well. (like : NodeJS1, NodeJS2,)

//? 2. readdirSync() : -- used to read the contents of a directory. (like : e:/private/girlfriend/photos)
// let files = fs.readdirSync(
//   "C:/Users/bhanu/OneDrive/Desktop/JvaFileHandling/NodeJS",
// );
// console.log(files);

//? 3. rmdirSync() : -- used to remove a directory. (like : e:/private/girlfriend/photos)
// fs.rmdirSync("C:/Users/bhanu/OneDrive/Desktop/JvaFileHandling/NodeJS", {
//   recursive: true,
//   force: true,
// });
// fs.rmdirSync("C:/Users/bhanu/OneDrive/Desktop/JvaFileHandling/NodeJS");

//? 4.writeFileSync() : -- used to create a new file and write data into it. (like : e:/private/girlfriend/photos/img.jpg)
// fs.writeFileSync("Secret.txt", "This is a secret file.");
// fs.writeFileSync(
//   "Secret.txt",
//   "This is a secret file. \n This is a secret file. \n This is a secret file. ",
// );
// fs.writeFileSync(
//   "<h1>Secret.txt</h1>",
//   "This is a secret file. \n This is a secret file. ",
// );

//? 5.readFileSync() : -- used to read the contents of a file. (like : e:/private/girlfriend/photos/img.jpg)
// let fileRead = fs.readFileSync("Secret.txt", "utf-8"); // utf-8 : -- used to read the file in human readable format. (like : e:/private/girlfriend/photos/img.jpg)
// console.log(fileRead);
// let htmlFileRead = fs.readFileSync("<h1>Secret.txt</h1>", "utf-8");
// console.log(htmlFileRead);

//? 6.appendFileSync() : -- used to append data to a file. (like : e:/private/girlfriend/photos/img.jpg)
// fs.appendFileSync(
//   "Secret.txt",
//   "This is a secret file. \n This is a secret file. \n This is a secret file. ",
// );
let appendedFileRead = fs.readFileSync("Secret.txt", "utf-8");

// ? 7.copyFileSync() : -- used to copy a file from one location to another.
// fs.copyFileSync("Secret.txt", "SecretCopy.txt");

// ? 8.startSync() : -- used to rename a file or directory.
let starts = fs.renameSync("Secret.txt", "SecretRenamed.txt");

console.log(starts);
console.log(starts.isDirectory());
console.log(starts.isFile());
console.log(starts.size);
console.log(starts.birthtime);
console.log(starts.mtime);

// ? 9.unlinkSync() : -- used to delete a file.
fs.unlinkSync("SecretRenamed.txt");
