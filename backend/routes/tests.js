const express = require('express');
const router = express.Router();
const TestSession = require('../models/TestSession');
const Question = require('../models/Question');

// POST start new test session
router.post('/start', async (req, res) => {
    try {
        const { questionCount = 10, timeLimit = 600 } = req.body; // 10 minutes default

        // Get random questions
        const questions = await Question.aggregate([
            { $sample: { size: questionCount } }
        ]);

        if (questions.length === 0) {
            return res.status(400).json({ message: 'No questions available. Please add some questions first.' });
        }

        // Create new test session
        const testSession = new TestSession({
            questions: questions.map(q => ({ questionId: q._id })),
            timeLimit,
            totalQuestions: questions.length
        });

        const savedSession = await testSession.save();

        // Return questions without correct answers
        const questionsForUser = questions.map(q => ({
            _id: q._id,
            questionText: q.questionText,
            options: q.options,
            difficulty: q.difficulty,
            category: q.category
        }));

        res.status(201).json({
            sessionId: savedSession._id,
            questions: questionsForUser,
            timeLimit: savedSession.timeLimit,
            startTime: savedSession.startTime
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST submit answer for a question
router.post('/:sessionId/answer', async (req, res) => {
    try {
        const { sessionId } = req.params;
        const { questionId, userAnswer } = req.body;

        // Ensure userAnswer is a number
        const numericUserAnswer = parseInt(userAnswer);
        if (isNaN(numericUserAnswer) || numericUserAnswer < 0 || numericUserAnswer > 3) {
            return res.status(400).json({ message: 'Valid answer (0-3) is required' });
        }

        const testSession = await TestSession.findById(sessionId);
        if (!testSession) {
            return res.status(404).json({ message: 'Test session not found' });
        }

        if (testSession.isCompleted) {
            return res.status(400).json({ message: 'Test session is already completed' });
        }

        // Find the question in the session
        const questionIndex = testSession.questions.findIndex(
            q => q.questionId.toString() === questionId
        );

        if (questionIndex === -1) {
            return res.status(404).json({ message: 'Question not found in this test session' });
        }

        // Get the correct answer from the Question model
        const question = await Question.findById(questionId);
        if (!question) {
            return res.status(404).json({ message: 'Question not found' });
        }

        // Update the answer
        testSession.questions[questionIndex].userAnswer = numericUserAnswer;
        testSession.questions[questionIndex].isCorrect = (numericUserAnswer === question.correctAnswer);

        await testSession.save();

        res.json({ 
            message: 'Answer submitted successfully',
            isCorrect: testSession.questions[questionIndex].isCorrect
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST complete test session
router.post('/:sessionId/complete', async (req, res) => {
    try {
        const { sessionId } = req.params;

        const testSession = await TestSession.findById(sessionId);
        if (!testSession) {
            return res.status(404).json({ message: 'Test session not found' });
        }

        if (testSession.isCompleted) {
            return res.status(400).json({ message: 'Test session is already completed' });
        }

        // Mark as completed
        testSession.isCompleted = true;
        testSession.endTime = new Date();

        const completedSession = await testSession.save();

        // Get detailed results with questions and correct answers
        const populatedSession = await TestSession.findById(sessionId)
            .populate('questions.questionId');

        const results = {
            sessionId: completedSession._id,
            score: completedSession.score,
            totalQuestions: completedSession.totalQuestions,
            percentage: completedSession.percentage,
            duration: completedSession.duration,
            questions: populatedSession.questions.map((q, index) => ({
                questionText: q.questionId.questionText,
                options: q.questionId.options,
                userAnswer: q.userAnswer,
                correctAnswer: q.questionId.correctAnswer,
                isCorrect: q.isCorrect
            }))
        };

        res.json(results);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET test session results
router.get('/:sessionId/results', async (req, res) => {
    try {
        const { sessionId } = req.params;

        const testSession = await TestSession.findById(sessionId)
            .populate('questions.questionId');

        if (!testSession) {
            return res.status(404).json({ message: 'Test session not found' });
        }

        if (!testSession.isCompleted) {
            return res.status(400).json({ message: 'Test session is not completed yet' });
        }

        const results = {
            sessionId: testSession._id,
            score: testSession.score,
            totalQuestions: testSession.totalQuestions,
            percentage: testSession.percentage,
            duration: testSession.duration,
            startTime: testSession.startTime,
            endTime: testSession.endTime,
            questions: testSession.questions.map((q, index) => ({
                questionText: q.questionId.questionText,
                options: q.questionId.options,
                userAnswer: q.userAnswer,
                correctAnswer: q.questionId.correctAnswer,
                isCorrect: q.isCorrect
            }))
        };

        res.json(results);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET test session status
router.get('/:sessionId/status', async (req, res) => {
    try {
        const { sessionId } = req.params;

        const testSession = await TestSession.findById(sessionId);
        if (!testSession) {
            return res.status(404).json({ message: 'Test session not found' });
        }

        const answeredQuestions = testSession.questions.filter(q => q.userAnswer !== undefined).length;
        const timeElapsed = Math.floor((Date.now() - testSession.startTime.getTime()) / 1000);
        const timeRemaining = Math.max(0, testSession.timeLimit - timeElapsed);

        res.json({
            sessionId: testSession._id,
            isCompleted: testSession.isCompleted,
            totalQuestions: testSession.totalQuestions,
            answeredQuestions,
            timeLimit: testSession.timeLimit,
            timeElapsed,
            timeRemaining,
            startTime: testSession.startTime
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;