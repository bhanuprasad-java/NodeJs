// ! OSModule: it is a Built in Module that we dont need to install it to use it and it will give us data about OS and hardware and Network etc...

import os from "os"; // (or) const os = reuaire("os"); the first os is the variable so we can give any name we want.
// console.log(os);

// ? 1. platform() : it will return our systems operating Syatem (OS). ex : win32.
console.log(os.platform());

// ? 2. arch() : it will return our Systems Architecture. ex: x64.

console.log(os.arch());

// ? 3. cpus() : it will return our Systems all the CPUs data.

console.log(os.cpus());
console.log(os.cpus().length); // it will return the cpu's cors
console.log(os.cpus()[0].speed); // speed of cpu
console.log(os.cpus()[0].times); //
console.log(os.cpus()[0].model); //

// ? 4. hostname() : it will return the hostname (or) syatems name given by the user.

console.log(os.hostname());

// ? 5. homedir() : it will return the home directry of syatem (the satrting path of files in syatem)

console.log(os.homedir());

// ? 6. totalmem() : it will return the toatl memory of the system.

console.log(os.totalmem());

// ? 7. freemem() : it will return the unused memory of the syatem.

console.log(os.freemem());

// ? 8. networkInterfaces() : it will return our syatems network. like ip address and version and all

console.log(os.networkInterfaces());
