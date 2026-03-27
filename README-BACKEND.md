# Flask Backend Documentation

## Quick Start

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Run the Flask server:
```bash
python run.py
```

3. Open browser to `http://localhost:5000/index.html`

## API Endpoints

All endpoints return JSON responses.

### Authentication

- `POST /api/auth/register` - Register new user
  - Request: `{"username": "user", "password": "pass"}`
  - Response: `{"ok": true, "message": "...", "user": {...}}`

- `POST /api/auth/login` - Login user
  - Request: `{"username": "user", "password": "pass"}`
  - Response: `{"ok": true, "message": "...", "user": {...}}`

- `POST /api/auth/logout` - Logout user
  - Response: `{"ok": true, "message": "..."}`

- `GET /api/auth/me` - Get current user
  - Response: `{"user": {...}}` or `{"user": null}`

### Challenges

- `POST /api/challenges/complete` - Mark challenge as completed
  - Request: `{"challenge_id": "ch-walk"}`
  - Response: `{"ok": true, "message": "...", "points_earned": 10, "new_total_points": 10}`

- `GET /api/challenges/progress` - Get progress
  - Response: `{"completed_ids": [...], "total": 7, "done": 2, "percent": 28}`

### Statistics

- `GET /api/stats/summary` - Get user statistics
  - Response: `{"points": 30, "completed_count": 2, "quiz_best_percent": 67, "level": "Еко ученик", "counts_by_category": [...]}`

### Profile

- `POST /api/profile/reset` - Reset user progress
  - Response: `{"ok": true, "message": "..."}`

- `GET /api/profile/tip` - Get personalized tip
  - Response: `{"title": "Фокус: Въздух", "text": "..."}`

### Quiz

- `POST /api/quiz/update-best` - Update best quiz score
  - Request: `{"score_percent": 100}`
  - Response: `{"ok": true, "quiz_best_percent": 100}`

## Database Schema

**users:**
- id (Integer, PK)
- username (String, unique)
- password_hash (String)
- points (Integer, default=0)
- quiz_best_percent (Integer, default=0)
- created_at (DateTime)

**challenge_completions:**
- id (Integer, PK)
- user_id (Integer, FK to users)
- challenge_id (String)
- completed_at (DateTime)
- Unique constraint: (user_id, challenge_id)

**quiz_results:**
- id (Integer, PK)
- user_id (Integer, FK to users)
- score_percent (Integer)
- completed_at (DateTime)

## Configuration

Edit `config.py` to change:
- `SECRET_KEY` - For session security (set via environment variable in production)
- `SQLALCHEMY_DATABASE_URI` - Database location (defaults to `instance/database.db`)

## Notes

- Passwords are hashed using Werkzeug's security utilities
- Sessions use Flask's built-in session management (cookies)
- Database is created automatically on first run
- Static content (articles, concepts, quiz, challenges) remains in frontend `main.js`
