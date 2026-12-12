const http = require("node:http");

const server = http.createServer((req, res) => {
  const headers = { "Content-Type": "text/plain; charset=utf-8" };

  if (req.url === "/") {
    res.writeHead(200, headers);
    res.end("Welcome to Node.js");
  } else if (req.url === "/about") {
    res.writeHead(200, headers);
    res.end("About Server-side Development");
  } else if (req.url === "/contact") {
    res.writeHead(200, headers);
    res.end("student@example.com");
  } else if (req.url === "/nodejs") {
    res.writeHead(200, headers);
    res.end("Node.js is a JavaScript runtime environment");
  } else {
    res.writeHead(404, headers);
    res.end("404 Not Found");
  }
});

server.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});
