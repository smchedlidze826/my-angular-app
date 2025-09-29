
const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
const port = 3000;

app.use(cors());

app.get('/api/todos', (req, res) => {
  fs.readFile(__dirname + '/src/assets/db.json', 'utf8', (err, data) => {
    if (err) {
      console.error(err);
      res.status(500).send('Error reading database file');
      return;
    }
    try {
      const todos = JSON.parse(data);
      res.json(todos);
    } catch (parseErr) {
      console.error(parseErr);
      res.status(500).send('Error parsing database file');
    }
  });
});

app.get('/', (req, res) => {
  res.send('Server is running');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
