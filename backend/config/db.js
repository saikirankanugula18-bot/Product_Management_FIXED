const mongoose = require('mongoose');
let pending;
function connectDB() {
  if (!process.env.MONGO_URI) return Promise.reject(new Error('Set MONGO_URI in backend/.env'));
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) return Promise.reject(new Error('Set JWT_SECRET with at least 32 characters'));
  if (!pending) pending = mongoose.connect(process.env.MONGO_URI).then(() => { console.log('MongoDB Connected Successfully'); return mongoose; }).catch(e => { pending = null; throw e; });
  return pending;
}
module.exports = connectDB;
