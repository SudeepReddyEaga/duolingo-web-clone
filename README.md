# 🦉 Duolingo Web App Clone - Technical & Beginner Documentation

Welcome to the **Duolingo Web App Clone**. This documentation is designed to be completely clear and easy to understand for everyone — whether you are a developer, a system evaluator, or someone without a technical background.

This document is divided into four main sections:
1. 🚀 **Setup Instructions** (How to run the app on your computer step-by-step)
2. 🏗️ **Architecture Overview** (How the application is built and works behind the scenes)
3. 🗄️ **Database Schema** (How data like users, lessons, and scores are organized)
4. 📡 **API Overview** (How the front screen and backend server talk to each other)

---

## 📌 Live Demo & Deployment Links

- 🌐 **Frontend Application (Netlify)**: [https://sudeepreddysduolingoclone.netlify.app/](https://sudeepreddysduolingoclone.netlify.app/)
- ⚙️ **Backend REST API (Render)**: [https://duolingo-web-clone-backend.onrender.com](https://duolingo-web-clone-backend.onrender.com)
- 📖 **Interactive OpenAPI Specs (Swagger UI)**: [https://duolingo-web-clone-backend.onrender.com/docs](https://duolingo-web-clone-backend.onrender.com/docs)
- 📚 **ReDoc API Documentation**: [https://duolingo-web-clone-backend.onrender.com/redoc](https://duolingo-web-clone-backend.onrender.com/redoc)
- 🔐 **Default Learner Account**: Username/Email: `learner` or `learner@example.com` | Password: `password`

---


## 1. 🚀 Setup Instructions

This section provides simple, step-by-step instructions to get the application running on your computer from scratch.

### 💡 Simple Explanation of What You Need
To run this application, your computer needs two main tools:
- **Python** (v3.10 or higher): Runs the backend server (the "brain" that checks answers and saves scores).
- **Node.js** (v20 or higher): Runs the frontend web application (the colorful interface you see on screen).

---

### Step 1: Backend Setup (The Server & Database)

The backend manages user accounts, lessons, hearts, streaks, and scores.

1. **Open your terminal or command prompt** and navigate to the `backend` folder:
   ```bash
   cd backend
   ```

2. **Create a virtual environment** (a isolated space for Python to install required software):
   - On **Windows**:
     ```powershell
     python -m venv .venv
     .\.venv\Scripts\activate
     ```
   - On **Mac / Linux**:
     ```bash
     python3 -m venv .venv
     source .venv/bin/activate
     ```

3. **Install the backend software dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Seed the Database with Sample Data**:
   *What does this do?* This automatically creates sample language courses (Spanish, Hindi, English, French, etc.), populates interactive questions, and creates a pre-configured learner account so you can test immediately without registering.
   ```bash
   python seed.py
   ```
   *Expected Output:* `Database duolingo.db successfully initialized and seeded with 11 courses and test user!`

5. **Start the Backend Server**:
   ```bash
   python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
   ```

- 🌐 **Backend API Link**: `http://localhost:8000`
- 📖 **Interactive API Documentation (Swagger)**: `http://localhost:8000/docs`

---

### Step 2: Frontend Setup (The User Interface)

The frontend is the visual screen where you play lessons, see your skill path, track your daily streak, and hear audio pronunciations.

1. **Open a SECOND terminal window** and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```

2. **Install the web application dependencies**:
   ```bash
   npm install
   ```

3. **Start the Frontend Application**:
   - Standard command:
     ```bash
     npm run dev -- -p 3000
     ```
   - If using the workspace embedded Node.js (Windows):
     ```powershell
     $env:PATH="d:\Downloads\scalerass\node\node-v20.11.1-win-x64;" + $env:PATH; npm run dev -- -p 3000
     ```

- 🌐 **Frontend Web App Link**: [http://localhost:3000](http://localhost:3000)

---

### Step 3: Log In & Start Playing!

Open your web browser (Chrome, Edge, Safari, or Firefox) and go to **[http://localhost:3000](http://localhost:3000)**.

Use the pre-created test learner account:
- **Username / Email**: `learner` or `learner@example.com`
- **Password**: `password`

---

## 2. 🏗️ Architecture Overview

### 💡 Simple Explanation (The Restaurant Analogy)
Think of this web application like a modern restaurant:
1. **The Frontend (The Dining Area & Menu)**: This is what the customer (learner) sees and interacts with. It displays colorful screens, skill paths, option cards, feedback bars, and plays sound effects.
2. **The Backend (The Kitchen)**: When the customer submits an answer or opens a lesson, the frontend sends a request to the backend. The backend checks if the answer is correct, calculates XP points, deducts hearts on mistakes, and updates daily streaks.
3. **The Database (The Storage Pantry)**: This is where all permanent records are kept — user accounts, earned XP, daily streaks, unlocked skills, and lesson questions.

---

### Visual System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           1. FRONTEND (User Browser)                        │
│                                                                             │
│   ┌─────────────────────────────────────────────────────────────────────┐   │
│   │                 Next.js 14 Web Application (Port 3000)              │   │
│   │                                                                     │   │
│   │  [ Skill Tree Path ]    [ Interactive Lesson ]    [ User Profile ]  │   │
│   │  - Unlocks & Crowns     - 5 Exercise Types        - Streak & Badges │   │
│   │  - Unit Banners         - Feedback Footer Drawer  - XP Progress     │   │
│   └───────────────────────────────────┬─────────────────────────────────┘   │
│                                       │                                     │
│                                       │ 🔊 Audio Speech Engine              │
│                                       ▼                                     │
│                         Web Speech API (Browser Audio)                      │
└───────────────────────────────────────┬─────────────────────────────────────┘
                                        │
                                        │ HTTP Requests (JSON)
                                        │ Session Cookie: session_id
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                          2. BACKEND (Python FastAPI)                        │
│                                (Port 8000)                                  │
│                                                                             │
│   ┌────────────────────────┐  ┌────────────────────────┐  ┌──────────────┐   │
│   │   Auth Router          │  │   Course Router        │  │ User Router  │   │
│   │   - Login & Register   │  │   - Skill Path Tree    │  │ - Stats & XP │   │
│   │   - Cookie Sessions    │  │   - Answer Evaluator   │  │ - Refill     │   │
│   └───────────┬────────────┘  └───────────┬────────────┘  └──────┬───────┘   │
│               │                           │                      │          │
│               └───────────────────────────┼──────────────────────┘          │
│                                           ▼                                 │
│                              SQLAlchemy ORM Layer                           │
└───────────────────────────────────────────┬─────────────────────────────────┘
                                            │
                                            │ SQL Database Queries
                                            ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           3. DATABASE (SQLite File)                         │
│                                (duolingo.db)                                │
│                                                                             │
│    Stores permanent data across 8 relational tables:                        │
│    - users                   - courses               - units                │
│    - skills                  - lessons               - exercises            │
│    - user_skill_progress     - user_lesson_progress                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### Component Breakdown

1. **Frontend (Next.js + TypeScript + Tailwind CSS)**:
   - **Skill Tree Path (`/`)**: Displays units and curving 3D skill nodes. Nodes change color based on state: Gold for Completed, Green for Active/Available, Gray for Locked.
   - **Lesson Player Loop (`/lesson/[id]`)**: Renders 5 distinct exercise types:
     - `MULTIPLE_CHOICE`: Select 1 card out of options.
     - `TRANSLATE`: Type the answer in text box (supports native script & English transliterations like typing *Dhanyavaad* for *धन्यवाद*).
     - `WORD_BANK`: Tap word chips to form translated sentences.
     - `FILL_IN_BLANK`: Select missing context word.
     - `MATCH_PAIRS`: Match left and right column word pairs.
   - **Feedback Footer**: Signature green drawer (*"Awesome!"*) or red drawer (*"Incorrect!"*) with animation.
   - **Audio Pronunciation Engine**: Uses browser-native `SpeechSynthesis` to pronounce exercise questions out loud when tapping the speaker icon.

2. **Backend (Python 3.12 + FastAPI + SQLAlchemy)**:
   - Evaluates exercise answers cleanly and flexibly.
   - Manages user sessions securely using HTTP-only cookies.
   - Updates user progress, daily streaks, earned XP, and deducts hearts on mistakes.

3. **Database (SQLite - `duolingo.db`)**:
   - A single, lightweight database file that stores all information reliably without requiring external database software installation.

---

## 3. 🗄️ Database Schema

### 💡 Simple Explanation (The Excel Spreadsheet Analogy)
Think of the database as an Excel workbook (`duolingo.db`) containing **8 spreadsheet tabs (tables)**. Each table stores a specific type of information:

1. **`users`**: Customer profiles (username, email, password, current streak, XP, hearts, gems).
2. **`courses`**: Available subjects to learn (Spanish, Hindi, English, Math, Chess).
3. **`units`**: Chapters within a course (e.g. Unit 1: Basic Phrases).
4. **`skills`**: Topics within a unit (e.g. Greetings 👋, Food 🍎, Animals 🐶).
5. **`lessons`**: Short 2-minute practice sessions inside a skill.
6. **`exercises`**: The actual questions inside a lesson (multiple choice, translation, word bank).
7. **`user_skill_progress`**: Keeps track of which skills a user has unlocked or finished.
8. **`user_lesson_progress`**: Records which specific lessons a user completed and their score.

---

### Entity-Relationship Diagram (ERD)

```
┌──────────────┐         ┌──────────────┐         ┌──────────────┐
│    users     │         │   courses    │         │    units     │
├──────────────┤         ├──────────────┤         ├──────────────┤
│ id (PK)      │         │ id (PK)      │         │ id (PK)      │
│ username     │         │ title        │◄───────┤ course_id    │
│ streak       │         │ language_pair│         │ title        │
│ total_xp     │         └──────────────┘         │ order        │
│ hearts       │                                  └──────┬───────┘
│ gems         │                                         │
└──────┬───────┘                                         ▼
       │                                          ┌──────────────┐
       │                                          │    skills    │
       │                                          ├──────────────┤
       │                                          │ id (PK)      │
       │                                  ┌──────┤ unit_id      │
       │                                  │       │ title        │
       │                                  │       └──────┬───────┘
       │                                  │              │
       ▼                                  ▼              ▼
┌─────────────────────┐        ┌──────────────────┐    ┌──────────────┐
│ user_skill_progress │        │user_lesson_progr.│    │   lessons    │
├─────────────────────┤        ├──────────────────┤    ├──────────────┤
│ user_id (FK)        │        │ user_id (FK)     │    │ id (PK)      │
│ skill_id (FK)       │        │ lesson_id (FK)   │◄───┤ skill_id     │
│ progress_level      │        │ completed        │    │ xp_reward    │
│ completed           │        │ score            │    └──────┬───────┘
└─────────────────────┘        └──────────────────┘           │
                                                              ▼
                                                       ┌──────────────┐
                                                       │  exercises   │
                                                       ├──────────────┤
                                                       │ id (PK)      │
                                                       │ lesson_id    │
                                                       │ type         │
                                                       │ question     │
                                                       │ correct_ans  │
                                                       │ options JSON │
                                                       └──────────────┘
```

---

### SQL Table Schema Definitions

Below are the exact database structure commands used to create the 8 tables:

```sql
-- 1. Users Table (Learner accounts & stats)
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR UNIQUE NOT NULL,
    email VARCHAR UNIQUE NOT NULL,
    display_name VARCHAR,
    hashed_password VARCHAR NOT NULL,
    streak INTEGER DEFAULT 0,
    total_xp INTEGER DEFAULT 0,
    hearts INTEGER DEFAULT 5,
    gems INTEGER DEFAULT 500,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Courses Table (Language & subject courses)
CREATE TABLE courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title VARCHAR NOT NULL,
    description VARCHAR,
    language_pair VARCHAR NOT NULL -- "es", "hi", "en", "te", etc.
);

-- 3. Units Table (Course chapters)
CREATE TABLE units (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR NOT NULL,
    description VARCHAR,
    "order" INTEGER NOT NULL
);

-- 4. Skills Table (Skill tree nodes)
CREATE TABLE skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    unit_id INTEGER REFERENCES units(id) ON DELETE CASCADE,
    title VARCHAR NOT NULL,
    icon VARCHAR NOT NULL,
    "order" INTEGER NOT NULL
);

-- 5. Lessons Table (Individual learning sessions)
CREATE TABLE lessons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    skill_id INTEGER REFERENCES skills(id) ON DELETE CASCADE,
    title VARCHAR NOT NULL,
    xp_reward INTEGER DEFAULT 10,
    "order" INTEGER NOT NULL
);

-- 6. Exercises Table (Individual questions)
CREATE TABLE exercises (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    lesson_id INTEGER REFERENCES lessons(id) ON DELETE CASCADE,
    type VARCHAR NOT NULL, -- MULTIPLE_CHOICE, TRANSLATE, WORD_BANK, FILL_IN_BLANK, MATCH_PAIRS
    question VARCHAR NOT NULL,
    correct_answer VARCHAR NOT NULL,
    options JSON, -- Array of string options or matching pair objects
    order_index INTEGER NOT NULL,
    xp_value INTEGER DEFAULT 3
);

-- 7. UserSkillProgress Table (User node lock & completion states)
CREATE TABLE user_skill_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    skill_id INTEGER REFERENCES skills(id) ON DELETE CASCADE,
    progress_level INTEGER DEFAULT 0,
    completed BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, skill_id)
);

-- 8. UserLessonProgress Table (Completed lessons & scores per user)
CREATE TABLE user_lesson_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    lesson_id INTEGER REFERENCES lessons(id) ON DELETE CASCADE,
    completed BOOLEAN DEFAULT FALSE,
    score INTEGER DEFAULT 0,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, lesson_id)
);
```

---

## 4. 📡 API Overview

### 💡 Simple Explanation (The Waiter Analogy)
An **API (Application Programming Interface)** acts like a waiter in a restaurant. 
When you click a button on the website (e.g., *"Submit Lesson"*), the frontend asks the API waiter to take your message to the server kitchen, process it, and bring back the updated result (e.g., *"You earned 10 XP! Current Streak: 6 Days!"*).

---

### Endpoint Reference Catalog

#### A. Authentication APIs

| Endpoint | Method | Non-Technical Description | Technical Payload Example |
| :--- | :--- | :--- | :--- |
| `/api/auth/register` | `POST` | Registers a brand new user account. | **Input**: `{"username": "john", "email": "john@test.com", "password": "123"}` |
| `/api/auth/login` | `POST` | Logs in an existing user and sets session. | **Input**: `{"username": "learner", "password": "password"}` |
| `/api/auth/me` | `GET` | Retrieves current logged-in learner details. | **Output**: User object with streak, XP, hearts, gems |
| `/api/auth/logout` | `POST` | Logs out user and clears session cookie. | **Output**: `{"message": "Logged out successfully"}` |

---

#### B. Course & Skill Path APIs

| Endpoint | Method | Non-Technical Description | Technical Payload Example |
| :--- | :--- | :--- | :--- |
| `/api/courses` | `GET` | Fetches list of all 11 available language courses. | **Output**: `[{"id": 1, "title": "Spanish", "language_pair": "es"}]` |
| `/api/courses/path?language=es` | `GET` | Returns full skill tree path for selected language with node lock/unlock states. | **Output**: Units array containing skills with states (`COMPLETED`, `AVAILABLE`, `LOCKED`) |
| `/api/courses/lessons/{id}` | `GET` | Loads exercises/questions for a specific lesson ID. | **Output**: Lesson object with array of 5 exercise types |
| `/api/courses/lessons/{id}/submit` | `POST` | Submits completed lesson score, updates user streak & XP in database. | **Input**: `{"score": 100, "hearts_remaining": 4}`<br>**Output**: `{"status": "success", "xp_gained": 10, "streak": 6}` |

---

#### C. User Stats & Gamification APIs

| Endpoint | Method | Non-Technical Description | Technical Payload Example |
| :--- | :--- | :--- | :--- |
| `/api/user/stats` | `GET` | Returns learner's current streak 🔥, XP, hearts ❤️, and gems 💎. | **Output**: `{"streak": 5, "total_xp": 150, "hearts": 5, "gems": 500}` |
| `/api/user/refill-hearts` | `POST` | Refills user hearts back to 5 in exchange for 50 gems. | **Output**: `{"hearts": 5, "gems": 450, "message": "Hearts refilled!"}` |
| `/api/leaderboard` | `GET` | Returns ranked leaderboard of user against seeded competitors. | **Output**: Array of ranked users sorted by total XP |

---

### Detailed Request & Response Examples

#### Example 1: Loading a Lesson (`GET /api/courses/lessons/1`)
When a learner clicks on an active skill node, the frontend calls this API to get questions:

**Response (`200 OK`)**:
```json
{
  "id": 1,
  "title": "Greetings Lesson 1",
  "xp_reward": 10,
  "exercises": [
    {
      "id": 101,
      "type": "MULTIPLE_CHOICE",
      "question": "How do you say 'Hello' in Spanish?",
      "correct_answer": "Hola",
      "options": ["Hola", "Adiós", "Gracias", "Por favor"],
      "order_index": 1
    },
    {
      "id": 102,
      "type": "TRANSLATE",
      "question": "Thank you very much!",
      "correct_answer": "Muchas gracias",
      "options": ["Muchas", "gracias", "de", "nada", "Hola"],
      "order_index": 2
    }
  ]
}
```

---

#### Example 2: Submitting a Completed Lesson (`POST /api/courses/lessons/1/submit`)
When the learner finishes all questions in a lesson, the frontend submits the results to award XP and increment streak:

**Request Body**:
```json
{
  "score": 100,
  "hearts_remaining": 5
}
```

**Response (`200 OK`)**:
```json
{
  "status": "success",
  "xp_gained": 10,
  "total_xp": 160,
  "streak": 6,
  "skill_completed": false,
  "message": "Lesson progress successfully saved!"
}
```
