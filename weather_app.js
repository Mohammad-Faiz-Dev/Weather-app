require('dotenv').config();

const express = require('express');
const axios = require('./.gitignore/node_modules/axios/index.d.cts');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true })); //Parse Form Data
app.use(express.static('public')); // optional for CSS

const API_KEY = process.env.API_KEY;

const DEFAULT_CITY = 'Lucknow,IN';

// Homepage
app.get('/', async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${DEFAULT_CITY}&appid=${API_KEY}&units=metric`
    );
    const weather = response.data;
    res.render('index', { weather, error: null }); // always include error
  } catch (err) {
    res.render('index', { weather: null, error: 'Could not fetch default city weather.' });
  }
});

// Form submission
app.post('/weather', async (req, res) => {
  const city = req.body.city;
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    const weather = response.data;
    res.render('index', { weather, error: null });
  } catch (err) {
    res.render('index', { weather: null, error: 'City not found. Try again.' });
  }
});

//Star Server
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});