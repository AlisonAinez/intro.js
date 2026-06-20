require("dotenv").config();

// raw-server.js (No NPM needed)
const { checkPrime } = require("crypto");
const http = require("http"); // Built-in module

const server = http.createServer((req, res) => {
  // req: Incoming request(method, url,headers)
  //res: Outgoing response(write, end)

  if (req.method === "GET" && req.url === "/") {
    //Manual route check
    if (req.url === "/") res.writeHead(200, { "Content-Type": "text/plain" }); // Manual headers
    res.end("Hello from Raw Node.js!"); // Send body & close
  } else {
    res.writeHead(404, { "Content-Type": "text/plan" });
    res.end("Not Found :("); // Basic error
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log("Raw server running on http://localhost:\${PORT}");
});
