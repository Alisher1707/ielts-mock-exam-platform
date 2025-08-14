const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ielts-mock-exam')
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((err) => {
    console.log('MongoDB connection failed. Running in development mode...');
    console.log('Please install MongoDB locally or use MongoDB Atlas for full functionality.');
});

const db = mongoose.connection;
db.on('error', (err) => {
    console.log('MongoDB connection error:', err.message);
});

// Routes
app.use('/api/questions', require('./routes/questions'));
app.use('/api/tests', require('./routes/tests'));

// Basic route
app.get('/', (req, res) => {
    res.json({ message: 'IELTS Mock Exam API Server' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});