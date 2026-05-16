# app.py

from flask import Flask, render_template

app = Flask(__name__)

# Home Page
@app.route('/')
def home():
    return render_template('index.html')

# Dashboard
@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

# Learn Page
@app.route('/learn')
def learn():
    return render_template('learn.html')

# Practice Page
@app.route('/practice')
def practice():
    return render_template('practice.html')

# Compete Page
@app.route('/compete')
def compete():
    return render_template('compete.html')

# Leaderboard
@app.route('/leaderboard')
def leaderboard():
    return render_template('leaderboard.html')

# Login
@app.route('/login')
def login():
    return render_template('login.html')

# Register
@app.route('/register')
def register():
    return render_template('register.html')

if __name__ == '__main__':
    app.run(debug=True)