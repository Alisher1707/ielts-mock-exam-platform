const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    questionText: {
        type: String,
        required: true,
        trim: true
    },
    options: [{
        type: String,
        required: true,
        trim: true
    }],
    correctAnswer: {
        type: Number,
        required: true,
        min: 0,
        max: 3
    },
    difficulty: {
        type: String,
        enum: ['easy', 'medium', 'hard'],
        default: 'medium'
    },
    category: {
        type: String,
        default: 'general'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update the updatedAt field before saving
questionSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

// Ensure we have exactly 4 options
questionSchema.pre('validate', function(next) {
    if (this.options.length !== 4) {
        next(new Error('Question must have exactly 4 options'));
    } else {
        next();
    }
});

module.exports = mongoose.model('Question', questionSchema);