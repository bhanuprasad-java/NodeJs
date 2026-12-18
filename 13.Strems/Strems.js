// ! Streams :
// * are a way to handle the data in Chuncks (Smaller Part of data) while remaining data will be proceesd in the background.
// * they are Stored in the Binary Format but if we display them they will be in buffer Format.

// ? Buffer:
// * is a temporary memeory area to Store binary data.

let buffer = Buffer.from("Last Day of Life");
console.log(buffer);
console.log(buffer.toString());

// ? Creating Chunks :
import { createReadStream } from "node:fs";
const straem = createReadStream("./manage.txt", {
  highWaterMark: 10,
});

straem.on("data", (chunk) => {
  console.log(chunk.toString());
  console.log(chunk.length);
});
