const express = require('express');
const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
  res.send('<h1>Hello Irene today</h1><p>Your Express app is working!</p>')
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});