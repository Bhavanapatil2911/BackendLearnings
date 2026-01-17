require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/test', (req, res) => {
  res.send('Hello jsnfk nedu!');
});

app.get('/home', (req, res) => {
  res.send('<h1> This is home page </h1>');
});

app.get('/about', (req, res) => {
  res.send('<h1> This is about page </h1>');
});


app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
}); 