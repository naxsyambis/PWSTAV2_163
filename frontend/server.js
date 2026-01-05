const express = require('express');
const path = require('path');

const app = express();
const PORT = 4000;

// serve static frontend
app.use(express.static(path.join(__dirname, 'public')));

// default page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.listen(PORT, () => {
  console.log(`Frontend running on http://localhost:${PORT}`);
});
