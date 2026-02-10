require('dotenv').config();
const express = require('express');
const cors = require('cors');
const {
    generateFibonacci,
    filterPrimes,
    calculateHCF,
    calculateLCM,
    getAIResponse
} = require('./utils');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
    res.json({
        is_success: true,
        official_email: process.env.OFFICIAL_EMAIL
    });
});

app.post('/bfhl', async (req, res) => {
    try {
        const keys = Object.keys(req.body);

        if (keys.length !== 1) {
            return res.status(400).json({
                is_success: false,
                official_email: process.env.OFFICIAL_EMAIL,
                error: 'Exactly one key required'
            });
        }

        const operation = keys[0];
        const input = req.body[operation];
        let result;

        if (operation === 'fibonacci') {
            result = generateFibonacci(input);
        } else if (operation === 'prime') {
            result = filterPrimes(input);
        } else if (operation === 'lcm') {
            result = calculateLCM(input);
        } else if (operation === 'hcf') {
            result = calculateHCF(input);
        } else if (operation === 'AI') {
            result = await getAIResponse(input);
        } else {
            return res.status(400).json({
                is_success: false,
                official_email: process.env.OFFICIAL_EMAIL,
                error: 'Invalid operation'
            });
        }

        res.json({
            is_success: true,
            official_email: process.env.OFFICIAL_EMAIL,
            data: result
        });

    } catch (error) {
        res.status(400).json({
            is_success: false,
            official_email: process.env.OFFICIAL_EMAIL,
            error: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
