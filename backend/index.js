const express = require('express');
const app = express();
const port = 3001;

app.get('/api/status', (req, res) => {
  res.json({ status: 'Backend is running!' });
});

app.listen(port, () => console.log(`Server listening on port ${port}`));