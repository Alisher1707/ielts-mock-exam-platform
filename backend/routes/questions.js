const express = require('express');
const router = express.Router();
const Question = require('../models/Question');

// GET all questions (Admin)
router.get('/', async (req, res) => {
    try {
        const questions = await Question.find().sort({ createdAt: -1 });
        res.json(questions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET single question by ID (Admin)
router.get('/:id', async (req, res) => {
    try {
        const question = await Question.findById(req.params.id);
        if (!question) {
            return res.status(404).json({ message: 'Question not found' });
        }
        res.json(question);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST create new question (Admin)
router.post('/', async (req, res) => {
    try {
        const { questionText, options, correctAnswer, difficulty, category } = req.body;

        // Validation
        if (!questionText || !options || options.length !== 4 || correctAnswer === undefined) {
            return res.status(400).json({ 
                message: 'Question text, 4 options, and correct answer are required' 
            });
        }

        if (correctAnswer < 0 || correctAnswer > 3) {
            return res.status(400).json({ 
                message: 'Correct answer must be between 0 and 3' 
            });
        }

        const question = new Question({
            questionText,
            options,
            correctAnswer,
            difficulty: difficulty || 'medium',
            category: category || 'general'
        });

        const savedQuestion = await question.save();
        res.status(201).json(savedQuestion);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// PUT update question (Admin)
router.put('/:id', async (req, res) => {
    try {
        const { questionText, options, correctAnswer, difficulty, category } = req.body;

        // Validation
        if (options && options.length !== 4) {
            return res.status(400).json({ 
                message: 'Must have exactly 4 options' 
            });
        }

        if (correctAnswer !== undefined && (correctAnswer < 0 || correctAnswer > 3)) {
            return res.status(400).json({ 
                message: 'Correct answer must be between 0 and 3' 
            });
        }

        const question = await Question.findById(req.params.id);
        if (!question) {
            return res.status(404).json({ message: 'Question not found' });
        }

        // Update fields
        if (questionText) question.questionText = questionText;
        if (options) question.options = options;
        if (correctAnswer !== undefined) question.correctAnswer = correctAnswer;
        if (difficulty) question.difficulty = difficulty;
        if (category) question.category = category;

        const updatedQuestion = await question.save();
        res.json(updatedQuestion);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE question (Admin)
router.delete('/:id', async (req, res) => {
    try {
        const question = await Question.findById(req.params.id);
        if (!question) {
            return res.status(404).json({ message: 'Question not found' });
        }

        await Question.findByIdAndDelete(req.params.id);
        res.json({ message: 'Question deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET random questions for test (User)
router.get('/random/:count', async (req, res) => {
    try {
        const count = parseInt(req.params.count) || 10;
        const questions = await Question.aggregate([
            { $sample: { size: count } },
            { $project: { 
                _id: 1, 
                questionText: 1, 
                options: 1, 
                difficulty: 1, 
                category: 1 
                // Note: correctAnswer is excluded for security
            }}
        ]);
        res.json(questions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;