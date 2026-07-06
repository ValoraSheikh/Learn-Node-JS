# Part 1: Introduction to Node.js

- Node JS helps us to run V8 JavaScript engine outside the browser, which also the core of google chrome.
- Because of this we can use JavaScript to build server-side applications.
- It provides a set of asynchronous I/O primitives to prevent JS code from blocking operations.
- When It have to perform a operation by the help of asynchronous I/O primitives, it does not block the execution of other code, and resume the operation when the response comes back.

It is used to create a new HTTP server and return it.

```javascript
http.createServer();
```

It takes a callback function as an argument.
```javascript
http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello World\n');
});
```

In here req is the `http.IncomingMessage` and res is the `http.ServerResponse`.
`request <http.IncomingMessage>`
`response <http.ServerResponse>`
