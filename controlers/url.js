const shortid = require('shortid');
const url = require('../modals/url');  

async function haddleGenreterNewSortUrl(req, res) {
    try {
        const body = req.body;
        console.log('Received body:', body);

        if (!body.url) {
            console.log('URL missing in request');
            return res.status(400).json({ error: 'url chahiye bhai' });
        }

        const shortId = shortid.generate();
        await url.create({
            shortId: shortId,
            redirectURL: body.url,
            visitHistory: [{ timestamp: Date.now() }],
        });
        return res.redirect('/');
    } catch (error) {
        console.error('Error:', error);
        return res.status(500).json({ error: 'Something went wrong' });
    }
}

async function haddleAnalitics(req, res) {
    try {
        const shortId = req.params.shortId;  // Changed to match schema
        console.log('Looking for shortId:', shortId);
        
        const result = await url.findOne({ shortId: shortId });  // Changed to match schema
        
        if (!result) {
            console.log('URL not found for shortId:', shortId);
            return res.status(404).json({ error: "URL not found" });
        }
        
        return res.json({
            totalClicks: result.visitHistory.length,
            analytics: result.visitHistory,
            redirectURL: result.redirectURL
        });
    } catch (error) {
        console.error('Analytics Error:', error);
        return res.status(500).json({ error: "Something went wrong" });
    }
}

async function handleDeleteUrl(req, res) {
    try {
        const shortId = req.params.shortId;
        await url.findOneAndDelete({ shortId });
        return res.redirect('/');
    } catch (error) {
        console.error('Delete Error:', error);
        return res.status(500).json({ error: 'Failed to delete URL' });
    }
}

module.exports = {
    haddleGenreterNewSortUrl,
    haddleAnalitics,
    handleDeleteUrl
};
