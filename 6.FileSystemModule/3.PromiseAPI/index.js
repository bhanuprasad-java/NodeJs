// ! Promise API :

import { mkdir, readdir, rmdir } from "fs";
import fs from "fs/promises";
// console.log(fs);

// ? mkdir() : makes a Directry.

// ex1 :

// try {
//   await fs.mkdir("C:/PromiseAPI");
//   console.log("Folder Has Been Created Sessesfully...😍");
// } catch (error) {
//   console.log(error);
// }

// ex2 :

// try {
//   await fs.mkdir("C:/weekday/monday", { recursive: true });
//   console.log("The File Hasbeen Created Sesessfully😍😍...");
// } catch (error) {
//   console.log(error);
// }

//? 2. readdir() : reads the directry and gives the folders present inside ,files also.

// try {
//   let result = await fs.readdir("C:/weekday/monday");
//   console.log(result);
// } catch (error) {
//   console.log(error);
// }

// ? 3. rmdir() : removes the directry if its Empty.

// ex1:

// try {
//   await fs.rmdir("C:/PromiseAPI");
//   console.log("The Folder Has Been Deleted Secessfully😍👌...");
// } catch (error) {
//   console.log(error);
// }

// ex2:

// try {
//   await fs.rm("C:/weekday", { recursive: true });
//   console.log("The Folder Has Been Deleted⭐...");
// } catch (error) {
//   console.log(error);
// }

// ex3:

// try {
//   await fs.rm("C:/weekday", { recursive: true, force: true });
//   console.log("The Folder Has Been Deleted⭐...");
// } catch (error) {
//   console.log(error);
// }

// ? 4.writeFile() : craetes the file and writes the data inside it.and it is manditory to write data inside it.

// try {
//   await fs.writeFile("C:/weekday/monday/college.txt", `Hello College`);
//   console.log("File hasbeen Craeated Sesessfully😍😍...");
// } catch (error) {
//   console.log(error);
// }

// ? 5.readFile() : displays the data inside the file.But it will be in Buffer Format to be able to understand we use "utf-8"

// try {
//   let data = await fs.readFile("C:/weekday/monday/college.txt", "utf-8");
//   console.log(data);
// } catch (error) {
//   console.log(error);
// }

// ? 6.appendFile() : it will Write the data without deleting the Previous data.

// let Programs = `
// int a = 10;
// int b = 20;
// System.out.println(a+b) // 30
// `;

// try {
//   await fs.appendFile("C:/weekday/monday/College.txt", Programs);
//   console.log("The Data HasBeen saved🤣...");
// } catch (error) {
//   console.log(error);
// }

// ? 7.copyFile() : Crates The File and Copys the given files data into it.

// try {
//   await fs.copyFile("C:/weekday/monday/College.txt", "app.java");
//   console.log("File Has Been Copyed Secessfully❤️...");
// } catch (error) {
//   console.log(error);
// }

//? 8.stat() : it will give us a Object That tells about the File.

// try {
//   let start = await fs.stat("app.java");
//   console.log(start);
//   console.log(start.isDirectory());
//   console.log(start.isFile());
//   console.log(start.size);
//   console.log(start.birthtime);
//   console.log(start.mtime);
// } catch (error) {
//   console.log(error);
// }

// ? 9.unlink() : delets the file.

// try {
//   await fs.unlink("C:/weekday/monday/College.txt");
//   console.log("The File Has Been Deleted😊...")
// } catch (error) {
//   console.log(error);
// }
