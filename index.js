// Import the built-in HTTP module
const http = require('http');

// Define the host and port our server will run on
const hostname = '127.0.0.1'; // This means localhost (your own computer)
const port = 3000;

// Create the server
const server = http.createServer((req, res) => {
    console.log('A request was received!');
    res.statusCode = 200; // 200 means "OK"
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello, MCP Server!');
});

// Tell the server to start listening for requests
server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});