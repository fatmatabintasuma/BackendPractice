const express = require('express');
const app = express();

// Middleware to handle JSON body requests
app.use(express.json());

const User = require('./models/User')
// Default route
app.get('/', (req, res) => {
  res.send('Backend server is running ✅');
});
 
// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
