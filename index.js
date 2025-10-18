const express = require('express');
const urlRoute = require('./routs/url.js')
const path = require('path')
const connectmongodb = require('./connection')
const URL = require('./modals/url');
const app = express();
const port = 4000;
app.use(express.json());
app.use(express.urlencoded({ extended: false }));  
app.set('view engine', 'ejs')
app.set('views', path.resolve('./view'))


app.get('/', async (req, res) => {
    try {
        const allUrls = await URL.find({});
        console.log('Found URLs:', allUrls); // Debug log
        res.render('home', { urls: allUrls });
    } catch (error) {
        console.error('Error fetching URLs:', error);
        res.render('home', { urls: [], error: 'Failed to load URLs' });
    }
});

connectmongodb('mongodb://127.0.0.1:27017/url-sortner')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log('MongoDB connection error:', err));

app.get('/:shortId', async (req, res) => {
  try {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate(
      { shortId },
      { $push: { visitHistory: { timestamp: Date.now() } } }
    );

    if (!entry) {
      return res.status(404).json({ error: 'Short URL not found' });
    }

    res.redirect(entry.redirectURL);
  } catch (error) {
    console.error('Redirect Error:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});



app.use('/url', urlRoute);
app.listen(port , ()=> console.log(`server started port: ${port}`) );