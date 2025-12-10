const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

// Basic route
app.get('/', (req, res) => {
    res.json({
        message: 'Simple Server Running',
        status: 'OK'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Simple Server running on port ${PORT}`);
});

process.on('SIGINT', () => {
    process.exit(0);
});