# IELTS Mock Imtihoni Mini Platformasi

IELTS Mock Exam Mini Platform - Bu full-stack web application bo'lib, IELTS imtihonini simulyatsiya qilish uchun yaratilgan. Platform admin panel va foydalanuvchi test sahifalaridan iborat.

## 🚀 Xususiyatlar

### Backend Features
- **Admin CRUD Operatsiyalar**: Savol qo'shish, o'qish, tahrirlash va o'chirish
- **Foydalanuvchi Test Sistemi**: Test boshlash, javob yuborish va natija olish
- **MongoDB Database**: Savollar va test natijalari saqlanadi
- **RESTful API**: To'liq hujjatlashtirilgan API endpointlar

### Frontend Features
- **React TypeScript**: Zamonaviy va responsive dizayn
- **Admin Panel**: Savollarni boshqarish uchun
- **Test Sahifasi**: Radio buttonlar bilan interaktiv test
- **Natija Sahifasi**: Batafsil natija va analitika
- **10 Daqiqalik Timer**: Real-time countdown timer
- **Tasodifiy Savollar**: Har bir test sessiyasida savollar aralash tartibda

## 🛠 Texnologiyalar

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- CORS
- dotenv

### Frontend
- React 18
- TypeScript
- React Router DOM
- Axios
- Modern CSS (CSS Grid, Flexbox, Animations)

## 📋 Talablar

- Node.js (v14+)
- MongoDB (local installation yoki MongoDB Atlas cloud)
- npm yoki yarn

### MongoDB Setup

#### Option 1: MongoDB Atlas (Cloud) - Tavsiya etiladi
1. [MongoDB Atlas](https://www.mongodb.com/atlas) saytiga kiring
2. Bepul cluster yarating
3. Database user yarating
4. Connection string ni oling
5. Backend `.env` faylida `MONGODB_URI` ni yangilang

#### Option 2: Local MongoDB
1. [MongoDB Community Server](https://www.mongodb.com/try/download/community) yuklab oling va o'rnating
2. MongoDB service ni ishga tushiring
3. Default connection string: `mongodb://localhost:27017/ielts-mock-exam`

## ⚡ O'rnatish va Ishga Tushirish

### 1. Repository ni clone qiling
```bash
git clone <repository-url>
cd ielts-mock-exam-platform
```

### 2. Backend ni sozlash

```bash
cd backend
npm install

# .env faylni sozlang
MONGODB_URI=mongodb://localhost:27017/ielts-mock-exam
PORT=5000
JWT_SECRET=your_jwt_secret_key_here

# Sample data yuklab oling (ixtiyoriy)
npm run seed

# Backend serverni ishga tushiring
npm run dev
```

Backend server `http://localhost:5000` da ishga tushadi.

### 3. Frontend ni sozlash

```bash
cd ../frontend
npm install

# Frontend ilovasini ishga tushiring
npm start
```

Frontend ilovasi `http://localhost:3000` da ishga tushadi.

## 📚 API Dokumentatsiyasi

### Base URL
```
http://localhost:5000/api
```

### Questions API

#### GET /questions
Barcha savollarni olish (Admin)
```http
GET /api/questions
```

**Response:**
```json
[
  {
    "_id": "64a1b2c3d4e5f6789012345",
    "questionText": "What is the capital of France?",
    "options": ["London", "Berlin", "Paris", "Madrid"],
    "correctAnswer": 2,
    "difficulty": "medium",
    "category": "general",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
```

#### GET /questions/:id
Bitta savolni ID orqali olish (Admin)
```http
GET /api/questions/64a1b2c3d4e5f6789012345
```

#### POST /questions
Yangi savol yaratish (Admin)
```http
POST /api/questions
Content-Type: application/json

{
  "questionText": "What is the capital of France?",
  "options": ["London", "Berlin", "Paris", "Madrid"],
  "correctAnswer": 2,
  "difficulty": "medium",
  "category": "general"
}
```

#### PUT /questions/:id
Savolni yangilash (Admin)
```http
PUT /api/questions/64a1b2c3d4e5f6789012345
Content-Type: application/json

{
  "questionText": "Updated question text?",
  "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
  "correctAnswer": 1,
  "difficulty": "hard"
}
```

#### DELETE /questions/:id
Savolni o'chirish (Admin)
```http
DELETE /api/questions/64a1b2c3d4e5f6789012345
```

#### GET /questions/random/:count
Tasodifiy savollar olish (User)
```http
GET /api/questions/random/10
```

### Tests API

#### POST /tests/start
Yangi test sessiyasini boshlash
```http
POST /api/tests/start
Content-Type: application/json

{
  "questionCount": 10,
  "timeLimit": 600
}
```

**Response:**
```json
{
  "sessionId": "64a1b2c3d4e5f6789012346",
  "questions": [...],
  "timeLimit": 600,
  "startTime": "2024-01-15T10:30:00Z"
}
```

#### POST /tests/:sessionId/answer
Javob yuborish
```http
POST /api/tests/64a1b2c3d4e5f6789012346/answer
Content-Type: application/json

{
  "questionId": "64a1b2c3d4e5f6789012345",
  "userAnswer": 2
}
```

#### POST /tests/:sessionId/complete
Test ni yakunlash
```http
POST /api/tests/64a1b2c3d4e5f6789012346/complete
```

#### GET /tests/:sessionId/results
Test natijalarini olish
```http
GET /api/tests/64a1b2c3d4e5f6789012346/results
```

#### GET /tests/:sessionId/status
Test holatini olish
```http
GET /api/tests/64a1b2c3d4e5f6789012346/status
```

## 🎯 Foydalanish

### Admin Panel
1. `/admin` sahifasiga o'ting
2. Yangi savollar qo'shing yoki mavjudlarini tahrirlang
3. Har bir savol uchun:
   - Savol matni
   - 4 ta javob varianti
   - To'g'ri javob (0-3)
   - Difficulty level
   - Kategoriya

### Test Qabul Qilish
1. Bosh sahifadan test parametrlarini tanlang
2. "Start Mock Test" tugmasini bosing
3. Savollarni javoblang (radio buttonlar orqali)
4. 10 daqiqalik timer tugagach yoki "Submit Test" bosganda test yakunlanadi
5. Batafsil natijalarni ko'ring

## 🔧 Loyiha Strukturasi

```
ielts-mock-exam-platform/
├── backend/
│   ├── models/
│   │   ├── Question.js
│   │   └── TestSession.js
│   ├── routes/
│   │   ├── questions.js
│   │   └── tests.js
│   ├── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Home.tsx
│   │   │   ├── AdminPanel.tsx
│   │   │   ├── TestPage.tsx
│   │   │   └── ResultsPage.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── App.tsx
│   │   └── App.css
│   └── package.json
└── README.md
```

## 🌟 Bonus Xususiyatlar

✅ **10 Daqiqalik Timer**: Real-time countdown with visual indicators
✅ **Tasodifiy Savollar**: Questions appear in random order
✅ **Responsive Design**: Mobile-friendly interface
✅ **Progress Tracking**: Visual progress bar and question navigation
✅ **Detailed Results**: Question-by-question analysis
✅ **Performance Tips**: Personalized recommendations based on score

## 🎨 Dizayn Xususiyatlari

- **Modern Gradient Backgrounds**: Eye-catching color schemes
- **Smooth Animations**: Hover effects and transitions
- **Card-based Layout**: Clean and organized content presentation
- **Responsive Grid System**: Works on all screen sizes
- **Custom Scrollbars**: Polished appearance
- **Loading States**: User-friendly loading indicators

## 🚀 Production Deploy

### Backend Deploy
```bash
cd backend
npm run start
```

### Frontend Build
```bash
cd frontend
npm run build
```

## 🤝 Development

### Backend Development
```bash
cd backend
npm run dev  # nodemon bilan development server
```

### Frontend Development
```bash
cd frontend
npm start    # React development server
```

## 📄 License

Bu loyiha MIT License ostida tarqatilgan.

## 👨‍💻 Muallif

Texnik Topshiriq - IELTS Mock Imtihoni Mini Platformasi

---

**Eslatma**: Bu loyiha educational maqsadlarda yaratilgan va haqiqiy IELTS imtihoni emas.