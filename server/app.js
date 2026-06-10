require('dotenv').config();
const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/decisions', require('./routes/decisions'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/dissents', require('./routes/dissents'));
app.use('/api/ai', require('./routes/ai'));
app.use('/api/analytics', require('./routes/analytics'));

app.get('/api/health', (req, res) => {
  res.json({ code: 0, message: 'running' });
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Decision Helper API running on port ${PORT}`);
});
