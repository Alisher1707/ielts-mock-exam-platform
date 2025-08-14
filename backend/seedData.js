const mongoose = require('mongoose');
require('dotenv').config();

const Question = require('./models/Question');

// Sample IELTS questions
const sampleQuestions = [
    {
        questionText: "What is the primary purpose of the IELTS speaking test?",
        options: [
            "To test pronunciation only",
            "To assess overall spoken English communication ability", 
            "To test vocabulary knowledge",
            "To test grammar rules"
        ],
        correctAnswer: 1,
        difficulty: "medium",
        category: "Speaking"
    },
    {
        questionText: "In IELTS Reading, how much time do you have to complete all three sections?",
        options: [
            "45 minutes",
            "50 minutes",
            "60 minutes",
            "75 minutes"
        ],
        correctAnswer: 2,
        difficulty: "easy",
        category: "Reading"
    },
    {
        questionText: "What is the word limit for IELTS Writing Task 1 (Academic)?",
        options: [
            "At least 120 words",
            "At least 150 words",
            "At least 200 words",
            "At least 250 words"
        ],
        correctAnswer: 1,
        difficulty: "easy",
        category: "Writing"
    },
    {
        questionText: "Which of the following is NOT a criterion for IELTS Writing assessment?",
        options: [
            "Task Achievement",
            "Coherence and Cohesion",
            "Pronunciation",
            "Grammatical Range and Accuracy"
        ],
        correctAnswer: 2,
        difficulty: "medium",
        category: "Writing"
    },
    {
        questionText: "In IELTS Listening, how many times is each recording played?",
        options: [
            "Once",
            "Twice", 
            "Three times",
            "It depends on the difficulty"
        ],
        correctAnswer: 0,
        difficulty: "easy",
        category: "Listening"
    },
    {
        questionText: "What is the band score range for IELTS?",
        options: [
            "1-10",
            "0-9",
            "1-9",
            "0-10"
        ],
        correctAnswer: 2,
        difficulty: "easy",
        category: "General"
    },
    {
        questionText: "Which part of IELTS Speaking test involves answering questions about familiar topics?",
        options: [
            "Part 1",
            "Part 2",
            "Part 3",
            "All parts"
        ],
        correctAnswer: 0,
        difficulty: "medium",
        category: "Speaking"
    },
    {
        questionText: "In IELTS Academic Reading, what types of texts are you likely to encounter?",
        options: [
            "Newspaper articles only",
            "Academic texts from journals, books, and magazines",
            "Personal letters",
            "Advertising materials"
        ],
        correctAnswer: 1,
        difficulty: "medium",
        category: "Reading"
    },
    {
        questionText: "What is the minimum word count for IELTS Writing Task 2?",
        options: [
            "200 words",
            "250 words",
            "300 words",
            "350 words"
        ],
        correctAnswer: 1,
        difficulty: "easy",
        category: "Writing"
    },
    {
        questionText: "How many sections are there in IELTS Listening test?",
        options: [
            "3 sections",
            "4 sections",
            "5 sections",
            "6 sections"
        ],
        correctAnswer: 1,
        difficulty: "easy",
        category: "Listening"
    },
    {
        questionText: "In IELTS Speaking Part 2, how long do you have to prepare your talk?",
        options: [
            "30 seconds",
            "1 minute",
            "2 minutes",
            "3 minutes"
        ],
        correctAnswer: 1,
        difficulty: "medium",
        category: "Speaking"
    },
    {
        questionText: "Which of these is the correct order of IELTS test components on test day?",
        options: [
            "Listening, Reading, Writing, Speaking",
            "Reading, Writing, Listening, Speaking",
            "Speaking, Listening, Reading, Writing",
            "Writing, Reading, Listening, Speaking"
        ],
        correctAnswer: 0,
        difficulty: "hard",
        category: "General"
    },
    {
        questionText: "What type of writing is IELTS Academic Writing Task 1?",
        options: [
            "Essay writing",
            "Letter writing",
            "Data description (graphs, charts, diagrams)",
            "Story writing"
        ],
        correctAnswer: 2,
        difficulty: "medium",
        category: "Writing"
    },
    {
        questionText: "In IELTS Reading, are you allowed to write on the question paper?",
        options: [
            "No, never",
            "Yes, you can make notes and underline",
            "Only with pencil",
            "Only in certain sections"
        ],
        correctAnswer: 1,
        difficulty: "medium",
        category: "Reading"
    },
    {
        questionText: "What happens if you write less than the minimum word count in IELTS Writing?",
        options: [
            "Nothing happens",
            "You get extra time",
            "Your score will be reduced",
            "You fail the test"
        ],
        correctAnswer: 2,
        difficulty: "hard",
        category: "Writing"
    }
];

async function seedDatabase() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ielts-mock-exam');
        console.log('Connected to MongoDB');

        // Clear existing questions
        await Question.deleteMany({});
        console.log('Cleared existing questions');

        // Insert sample questions
        const insertedQuestions = await Question.insertMany(sampleQuestions);
        console.log(`Inserted ${insertedQuestions.length} sample questions`);

        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();