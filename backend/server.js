const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config({ path: require('path').join(__dirname, '.env') });
const connectDB = require('./config/db');
const app = express();
app.use(cors());
app.use(express.json());
if (require.main === module) {
  const port = process.env.PORT || 5000;
  connectDB().then(() => app.listen(port, () => console.log(`Server running on port ${port}`))).catch(err => { console.error('MongoDB connection failed:', err.message); process.exit(1); });
} else {
  app.use(async (req,res,next) => { try { await connectDB(); next(); } catch(e) { res.status(503).json({message:e.message}); } });
}
app.get('/', (req,res) => res.send('Product Management API is running'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api', require('./routes/inventory'));
module.exports = app;
