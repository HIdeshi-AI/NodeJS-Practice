const http = require("node:http");

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Request received");
});

server.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});
