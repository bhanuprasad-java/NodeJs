// ! HTTP Module : It is used to make communication with the servar.

import http from "http";
// let server = http.createServer((req, res) => {
//   //   console.log(req);
//   //   console.log(res);
//   //   console.log("Server Created");
//   //   console.log(req.url);
//   //   console.log(req.method);
//   //   console.log(req.headers);
//   //   console.log(req.httpVersion);

//   //   res.statusCode = 200;
//   //   res.statusMessage = "OK";
//   //   res.setHeader("Content-Type", "text/html");
//   //   res.end("<h1>Wlecome</h1>");

//   // (or)

//   res.writeHead(200, "Good", { "Content-Type": "text/html" });
//   res.write("<h1> Hope You Get it </h1>");
//   res.write("<p> If not Serious Problems Will Occur. </p>");
//   res.end();
// });

// ? Routing

// let server = http.createServer((req, res) => {
//   if (req.url === "/") {
//     res.writeHead(200, "OK", { "content-type": "text/html" });
//     res.end("<h1>Home Page </h1>");
//   } else if (req.url === "/about") {
//     res.writeHead(200, "OK", { "content-type": "text/html" });
//     res.end("<h1>About Page</h1>");
//   } else if (req.url === "/content") {
//     res.writeHead(200, "OK", { "content-type": "text/html" });
//     res.end("<h1>Content Page</h1>");
//   } else {
//     res.write(404, "Not Found", { "content-type": "text/html" });
//     res.end("${req.url} Page Not Found");
//   }
// });

// ? GET :

// let server = http.createServer((req, res) => {
//   if (req.url === "/" && req.method === "GET") {
//     res.writeHead(200, "OK", { "content-type": "text/html" });
//     res.end("<h1>Home Page </h1>");
//   } else if (req.url === "/about" && req.method === "GET") {
//     res.writeHead(200, "OK", { "content-type": "text/html" });
//     res.end("<h1>About Page</h1>");
//   } else if (req.url === "/content" && req.method === "GET") {
//     res.writeHead(200, "OK", { "content-type": "text/html" });
//     res.end("<h1>Content Page</h1>");
//   } else {
//     res.writeHead(404, "Not Found", { "content-type": "text/html" });
//     res.end(`${req.url} Page Not Found`);
//   }
// });
// server.listen(8080, () => {
//   console.log("Server started at port : 8080");
// });

// ! Routing and URL Module

import { URL } from "url"; //import { URL } from "url": Imports Node's built-in URL class (using destructuring) so you can easily break a web address into parts like the path and query parameters.
const server = http.createServer((req, res) => {
  // http.createServer((req, res) => { ... }): Creates a web server. Every time someone visits your website, this arrow function runs automatically with two objects:
});

// req.url: Only gives the path part of the request (for example, /product?category=phone).
// • new URL(...): Combines the base host (http://localhost:5000) with req.url to create a complete URL object (myURL). This lets you cleanly separate the pathname (/product) from the query parameters (?category=phone).

const myURL = new URL(req.url, `http://${req.headers.host}`);
console.log(myURL);

// myURL.pathname === "/" : Checks if the user visited the root home address (http://localhost:5000/).
// res.writeHead(200, ...): Sets the HTTP status code to 200 (Success) and tells the browser that the response is HTML ("text/html"), not plain text.
// res.end("<h1>Home Page</h1>"): Sends the HTML heading to the browser and finishes the respons

if (myURL.pathname === "/") {
  res.writeHead(200, "OK", { "content-type": "text/html" });
  res.end("<h1>Home Page</h1>");
}
