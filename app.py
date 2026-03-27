from flask import Flask, request, jsonify, session
from flask_cors import CORS
from config import Config
from models import db, User, ChallengeCompletion, QuizResult
from datetime import datetime
import os

# Challenge data (matches frontend CHALLENGES array)
CHALLENGES = [
    {"id": "ch-walk", "category": "Въздух", "difficulty": "лесно"},
    {"id": "ch-bottle", "category": "Отпадъци", "difficulty": "лесно"},
    {"id": "ch-sort", "category": "Отпадъци", "difficulty": "средно"},
    {"id": "ch-shower", "category": "Вода", "difficulty": "лесно"},
    {"id": "ch-meatless", "category": "Климат", "difficulty": "средно"},
    {"id": "ch-plant", "category": "Биоразнообразие", "difficulty": "средно"},
    {"id": "ch-ngo", "category": "НПО", "difficulty": "трудно"},
]

DIFFICULTY_POINTS = {"лесно": 10, "средно": 20, "трудно": 30}

TIP_BY_CATEGORY = {
    "Въздух": "Комбинирай ходене пеша с градски транспорт. Това често намалява трафика и емисиите.",
    "Вода": "Затваряй водата при сапунисване/миене на зъби. Малка промяна, голям ефект във времето.",
    "Отпадъци": "Започни с 1 навик: носи торбичка и бутилка за многократна употреба.",
    "Климат": "Планирай храненията си и намалявай хранителните отпадъци — това също влияе на емисиите.",
    "Биоразнообразие": "Избирай местни растения и избягвай излишни пестициди — подкрепя опрашителите.",
    "НПО": "Провери локални кампании или училищни инициативи — участието е най-лесно, когато е близо.",
}

def create_app():
    app = Flask(__name__, static_folder='.', static_url_path='')
    app.config.from_object(Config)
    
    # Enable CORS for frontend
    CORS(app, supports_credentials=True, origins=['http://localhost:5000', 'http://127.0.0.1:5000', 'file://'])
    
    db.init_app(app)
    
    # Create instance folder and database tables
    with app.app_context():
        os.makedirs('instance', exist_ok=True)
        db.create_all()
    
    # Helper function to get current user
    def get_current_user():
        if 'user_id' not in session:
            return None
        return User.query.get(session['user_id'])
    
    # Helper function to compute level
    def compute_level(points):
        if points >= 200:
            return "Еко герой"
        if points >= 120:
            return "Еко лидер"
        if points >= 60:
            return "Еко приятел"
        if points >= 20:
            return "Еко ученик"
        return "Начинаещ"
    
    # Authentication endpoints
    @app.route('/api/auth/register', methods=['POST'])
    def register():
        data = request.get_json()
        username = data.get('username', '').strip()
        password = data.get('password', '')
        
        if not username or len(username) < 2:
            return jsonify({'ok': False, 'message': 'Потребителското име трябва да е поне 2 символа.'}), 400
        
        if not password or len(password) < 4:
            return jsonify({'ok': False, 'message': 'Паролата трябва да е поне 4 символа (демо).'}), 400
        
        if User.query.filter_by(username=username).first():
            return jsonify({'ok': False, 'message': 'Това име вече е заето.'}), 400
        
        try:
            user = User(username=username)
            user.set_password(password)
            db.session.add(user)
            db.session.commit()
            
            session['user_id'] = user.id
            return jsonify({
                'ok': True,
                'message': 'Регистрацията е успешна.',
                'user': user.to_dict()
            }), 200
        except Exception as e:
            db.session.rollback()
            return jsonify({'ok': False, 'message': f'Грешка при регистрация: {str(e)}'}), 500
    
    @app.route('/api/auth/login', methods=['POST'])
    def login():
        data = request.get_json()
        username = data.get('username', '').strip()
        password = data.get('password', '')
        
        user = User.query.filter_by(username=username).first()
        if not user or not user.check_password(password):
            return jsonify({'ok': False, 'message': 'Грешно потребителско име или парола.'}), 401
        
        session['user_id'] = user.id
        return jsonify({
            'ok': True,
            'message': 'Успешен вход.',
            'user': user.to_dict()
        }), 200
    
    @app.route('/api/auth/logout', methods=['POST'])
    def logout():
        session.clear()
        return jsonify({'ok': True, 'message': 'Излязохте от профила.'}), 200
    
    @app.route('/api/auth/me', methods=['GET'])
    def get_current_user_info():
        user = get_current_user()
        if not user:
            return jsonify({'user': None}), 200
        return jsonify({'user': user.to_dict()}), 200
    
    # Challenge endpoints
    @app.route('/api/challenges/complete', methods=['POST'])
    def complete_challenge():
        user = get_current_user()
        if not user:
            return jsonify({'ok': False, 'message': 'Първо влез в профила си, за да запазиш прогреса.'}), 401
        
        data = request.get_json()
        challenge_id = data.get('challenge_id')
        
        if not challenge_id:
            return jsonify({'ok': False, 'message': 'Невалидно ID на предизвикателство.'}), 400
        
        # Check if already completed
        existing = ChallengeCompletion.query.filter_by(
            user_id=user.id,
            challenge_id=challenge_id
        ).first()
        
        if existing:
            return jsonify({'ok': False, 'message': 'Това предизвикателство вече е изпълнено.'}), 400
        
        # Find challenge to get difficulty
        challenge = next((c for c in CHALLENGES if c['id'] == challenge_id), None)
        if not challenge:
            return jsonify({'ok': False, 'message': 'Предизвикателството не е намерено.'}), 404
        
        try:
            # Create completion record
            completion = ChallengeCompletion(
                user_id=user.id,
                challenge_id=challenge_id
            )
            db.session.add(completion)
            
            # Update user points
            points_earned = DIFFICULTY_POINTS.get(challenge['difficulty'], 10)
            user.points += points_earned
            
            db.session.commit()
            
            return jsonify({
                'ok': True,
                'message': f'Браво! +{points_earned} точки.',
                'points_earned': points_earned,
                'new_total_points': user.points
            }), 200
        except Exception as e:
            db.session.rollback()
            return jsonify({'ok': False, 'message': f'Грешка при запис: {str(e)}'}), 500
    
    @app.route('/api/challenges/progress', methods=['GET'])
    def get_progress():
        user = get_current_user()
        if not user:
            return jsonify({
                'completed_ids': [],
                'total': len(CHALLENGES),
                'done': 0,
                'percent': 0
            }), 200
        
        completed_ids = [cc.challenge_id for cc in user.completed_challenges]
        done = len(completed_ids)
        total = len(CHALLENGES)
        percent = round((done / total * 100)) if total > 0 else 0
        
        return jsonify({
            'completed_ids': completed_ids,
            'total': total,
            'done': done,
            'percent': percent
        }), 200
    
    # Statistics endpoints
    @app.route('/api/stats/summary', methods=['GET'])
    def get_stats():
        user = get_current_user()
        if not user:
            return jsonify({
                'points': 0,
                'completed_count': 0,
                'quiz_best_percent': 0,
                'level': 'Начинаещ',
                'counts_by_category': []
            }), 200
        
        completed_ids = {cc.challenge_id for cc in user.completed_challenges}
        
        # Count by category
        categories = {}
        for ch in CHALLENGES:
            cat = ch['category']
            if cat not in categories:
                categories[cat] = {'total': 0, 'done': 0}
            categories[cat]['total'] += 1
            if ch['id'] in completed_ids:
                categories[cat]['done'] += 1
        
        counts_by_category = [
            {'cat': cat, 'done': data['done'], 'total': data['total']}
            for cat, data in sorted(categories.items())
        ]
        
        return jsonify({
            'points': user.points,
            'completed_count': len(completed_ids),
            'quiz_best_percent': user.quiz_best_percent,
            'level': compute_level(user.points),
            'counts_by_category': counts_by_category
        }), 200
    
    # Profile endpoints
    @app.route('/api/profile/reset', methods=['POST'])
    def reset_progress():
        user = get_current_user()
        if not user:
            return jsonify({'ok': False, 'message': 'Не сте в профил.'}), 401
        
        try:
            # Delete all completions
            ChallengeCompletion.query.filter_by(user_id=user.id).delete()
            # Reset points and quiz best
            user.points = 0
            user.quiz_best_percent = 0
            db.session.commit()
            
            return jsonify({'ok': True, 'message': 'Данните са нулирани.'}), 200
        except Exception as e:
            db.session.rollback()
            return jsonify({'ok': False, 'message': f'Грешка при нулиране: {str(e)}'}), 500
    
    @app.route('/api/profile/tip', methods=['GET'])
    def get_tip():
        user = get_current_user()
        if not user:
            return jsonify({
                'title': 'Влез в профила си',
                'text': 'Регистрирай се/влез и започни еко-предизвикателства, за да получиш персонализиран съвет.'
            }), 200
        
        completed_ids = {cc.challenge_id for cc in user.completed_challenges}
        
        # Count completions by category
        category_counts = {}
        for ch in CHALLENGES:
            cat = ch['category']
            if cat not in category_counts:
                category_counts[cat] = 0
            if ch['id'] in completed_ids:
                category_counts[cat] += 1
        
        # Find category with least completions
        if category_counts:
            min_cat = min(category_counts.items(), key=lambda x: x[1])[0]
        else:
            min_cat = 'Отпадъци'
        
        tip_text = TIP_BY_CATEGORY.get(min_cat, 'Избери малка промяна, която можеш да повториш всеки ден.')
        
        return jsonify({
            'title': f'Фокус: {min_cat}',
            'text': tip_text
        }), 200
    
    # Update quiz best score endpoint
    @app.route('/api/quiz/update-best', methods=['POST'])
    def update_quiz_best():
        user = get_current_user()
        if not user:
            return jsonify({'ok': False, 'message': 'Не сте в профил.'}), 401
        
        data = request.get_json()
        score_percent = data.get('score_percent', 0)
        
        if not isinstance(score_percent, int) or score_percent < 0 or score_percent > 100:
            return jsonify({'ok': False, 'message': 'Невалиден резултат.'}), 400
        
        try:
            if score_percent > user.quiz_best_percent:
                user.quiz_best_percent = score_percent
                db.session.commit()
            
            return jsonify({'ok': True, 'quiz_best_percent': user.quiz_best_percent}), 200
        except Exception as e:
            db.session.rollback()
            return jsonify({'ok': False, 'message': f'Грешка при запис: {str(e)}'}), 500
    
    # Serve index.html at root
    @app.route('/')
    def index():
        return app.send_static_file('index.html')
    
    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, host='0.0.0.0', port=80)
