const mongoose = require('mongoose');

const testSessionSchema = new mongoose.Schema({
    userId: {
        type: String,
        default: 'anonymous'
    },
    questions: [{
        questionId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Question',
            required: true
        },
        userAnswer: {
            type: Number,
            min: 0,
            max: 3
        },
        isCorrect: {
            type: Boolean,
            default: false
        }
    }],
    score: {
        type: Number,
        default: 0
    },
    totalQuestions: {
        type: Number,
        default: 0
    },
    percentage: {
        type: Number,
        default: 0
    },
    startTime: {
        type: Date,
        default: Date.now
    },
    endTime: {
        type: Date
    },
    duration: {
        type: Number, // in seconds
        default: 0
    },
    isCompleted: {
        type: Boolean,
        default: false
    },
    timeLimit: {
        type: Number, // in seconds
        default: 600 // 10 minutes
    }
});

// Calculate score and percentage before saving
testSessionSchema.pre('save', function(next) {
    if (this.isCompleted) {
        // Only count answered questions as correct
        this.score = this.questions.filter(q => q.userAnswer !== undefined && q.isCorrect === true).length;
        this.totalQuestions = this.questions.length;
        this.percentage = this.totalQuestions > 0 ? Math.round((this.score / this.totalQuestions) * 100) : 0;
        
        if (this.endTime) {
            this.duration = Math.floor((this.endTime - this.startTime) / 1000);
        }
    }
    next();
});

module.exports = mongoose.model('TestSession', testSessionSchema);