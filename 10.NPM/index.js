// ! NPM : 
// ? Node Pakage Manager
// ? Link : http:/npmjs.com

// TODO i) Nodeman (Used to make Changes without Restarting in the terminal)

import http from "http"
const server = http.createServer(req, res) => {
    if(req.url === "/") {
        res.writeHead(200, "OK", ("content-type":"text/html"))
    }
}

// TODO Chalk

// TODO 