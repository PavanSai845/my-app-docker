const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://mongo:27017/testdb');

const Data = mongoose.model('Data', { name: String });

app.get('/', async (req, res) => {
  const data = await Data.find();
  res.json(data);
});

app.post('/add', async (req, res) => {
  const newData = new Data({ name: req.body.name });
  await newData.save();
  res.send("Saved");
});

app.listen(3000, () => console.log("App running"));