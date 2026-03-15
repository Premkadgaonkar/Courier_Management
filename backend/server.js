const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path'); // NEW
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/shipments', require('./routes/shipments'));
app.use('/api/admin', require('./routes/admin'));

// -------- SERVE FRONTEND (NEW) --------
app.use(express.static(path.join(__dirname, '../frontend/build')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
});
// -------------------------------------

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/courier-logistics', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.error('MongoDB connection error:', err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
