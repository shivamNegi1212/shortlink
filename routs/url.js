const express = require('express');
const { haddleGenreterNewSortUrl, haddleAnalitics, handleDeleteUrl } = require('../controlers/url');
const router = express.Router();

router.post('/', haddleGenreterNewSortUrl);
router.get('/analytics/:shortId', haddleAnalitics);
router.post('/delete/:shortId', handleDeleteUrl);

module.exports = router;