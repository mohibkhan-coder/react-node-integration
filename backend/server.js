// backend/server.js
const http = require('http');

const server = http.createServer((req, res) => {
  // Enable CORS so React can talk to this server
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  // Route for Lab Practice (/api/message)
  if (req.url === '/api/message' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({ message: 'Hello from backend!' }));
  } 
  // Route for Lab Assessment Part 3 (/api/info)
  else if (req.url === '/api/info' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({ info: 'React is communicating with Node.js' }));
  } 
  // If any other route is visited
  else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

server.listen(5000, () => {
  console.log('Server is running on http://localhost:5000');
});