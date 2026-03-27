#!/usr/bin/env python3
"""
Simple script to run the Flask development server
"""
from app import create_app

if __name__ == '__main__':
    app = create_app()
    print("Starting EcoLifeTracker Flask backend...")
    print("Backend API: http://localhost:5000")
    print("Frontend: http://localhost:5000/index.html")
    print("\nPress CTRL+C to stop the server")
    app.run(debug=True, host='0.0.0.0', port=5000)
