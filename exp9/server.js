const http = require('http');
const os = require('os');
const path = require('path');
const EventEmitter = require('events');

// events module: print a message for every visit
const event = new EventEmitter();
event.on('visit', (url) => console.log('Visited ' + url));

// http module: create the server
const server = http.createServer((req, res) => {
  event.emit('visit', req.url);
  res.setHeader('Content-Type', 'text/html');

  if (req.url === '/') {
    res.end('<h1>Home</h1> <a href="/os">OS module</a> <a href="/path">Path module</a>');
  } else if (req.url === '/os') {
    res.end(`<h1>OS module</h1>
      <p>Platform: ${os.platform()}</p>
      <p>CPU cores: ${os.cpus().length}</p>
      <p>Free memory: ${os.freemem()} bytes</p>`);
  } else if (req.url === '/path') {
    res.end(`<h1>Path module</h1>
      <p>File name: ${path.basename(__filename)}</p>
      <p>Extension: ${path.extname(__filename)}</p>
      <p>Folder: ${path.dirname(__filename)}</p>`);
  } else {
    res.statusCode = 404;
    res.end('<h1>Page not found</h1>');
  }
});

server.listen(4000, () => console.log('Server running on port 4000'));