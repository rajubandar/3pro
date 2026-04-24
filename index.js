const express = require('express');

const app = express();
const PORT = 8080;

// Middleware
app.use(express.json());

// GET /health endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;
