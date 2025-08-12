from flask import Flask, send_from_directory
from flask_cors import CORS
import os
from backend.models import init_db
from backend.routes.event_routes import event_bp
from backend.routes.auth_routes import auth_bp

def create_app():
    app = Flask(__name__)
    app.secret_key = "your_secret_key_here"
    CORS(app)

    # Initialize DB
    init_db()

    # Register routes
    app.register_blueprint(event_bp)
    app.register_blueprint(auth_bp)

    # Serve frontend files
    @app.route('/')
    def serve_index():
        return send_from_directory(os.path.join(os.getcwd(), 'frontend'), 'login.html')

    @app.route('/<path:filename>')
    def serve_static(filename):
        return send_from_directory(os.path.join(os.getcwd(), 'frontend'), filename)

    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True)
