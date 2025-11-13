require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const analyzeRoute = require('./routes/analyzeRoute');
const planRoute = require('./routes/planRoute');
const healthRoute = require('./routes/healthCheck');

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '1mb' }));

app.use('/api/analyze', analyzeRoute);
app.use('/api/plan', planRoute);
app.use('/api/health', healthRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>console.log(`Backend running on port ${PORT}`));
