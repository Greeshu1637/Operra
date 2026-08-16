import os

from dotenv import load_dotenv
from flask import Flask, jsonify
from flask_cors import CORS

from config import Config
from models import db
from routes import register_blueprints
from seed import seed_demo_users

load_dotenv()


def create_app():
    """Application factory — builds and configures the Flask app."""
    app = Flask(__name__)
    app.config.from_object(Config)

    cors_origins = os.getenv("CORS_ORIGINS", "http://localhost:5173")
    CORS(
        app,
        origins=[origin.strip() for origin in cors_origins.split(",")],
        supports_credentials=True,
        allow_headers=["Content-Type"],
        methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    )

    db.init_app(app)
    register_blueprints(app)

    with app.app_context():
        db.create_all()
        seed_demo_users()

    @app.route("/")
    def health_check():
        return jsonify(
            {
                "message": "Operra Backend Running Successfully",
                "version": "1.0.0",
            }
        )

    return app
