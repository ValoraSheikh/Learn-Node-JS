import { createServer } from "node:http";

const hostname = "localhost";
const port = 3000;

// create a new http server and returns it
const server = createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-type', 'text/plain')
  res.end('Hello World\n')
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`)
})
