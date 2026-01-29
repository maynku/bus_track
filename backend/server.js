require('dotenv').config();
const express = require('express');
const db = require('./db/db');

const app = express();


app.get('/', (req, res) => {
  res.send('Hello World')
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})