// server.js
const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

// Middleware
app.use(express.static('public'));

// Store your HTML payload in a variable or file
const htmlPayload = `<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Your entire HTML payload here -->
  <!-- Copy the entire HTML from your question -->
</head>
<body>
  <!-- Body content -->
</body>
</html>`;

// Route to serve the payload
app.get('/', (req, res) => {
  res.set('Content-Type', 'text/html');
  res.send(htmlPayload);
});

// Alternative: Serve from file
app.get('/from-file', (req, res) => {
  const filePath = path.join(__dirname, 'payload.html');
  res.sendFile(filePath);
});

// To handle POST requests if needed
app.post('/', (req, res) => {
  // You can modify payload based on request
  res.set('Content-Type', 'text/html');
  res.send(htmlPayload);
});

// Serve static assets if needed
app.use('/assets', express.static(path.join(__dirname, 'assets')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Payload accessible at: http://localhost:${PORT}/`);
});
