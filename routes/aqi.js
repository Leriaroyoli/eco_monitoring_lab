const express = require('express');
const router = express.Router();
const { calculateAQI } = require('../utils/aqiCalculator');

router.post('/calc', (req, res) => {
    try {
        const data = req.body;
        const result = calculateAQI(data);

        res.json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Помилка розрахунку AQI:', error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;