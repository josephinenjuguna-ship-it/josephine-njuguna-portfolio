import os

from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv

from app.routes.health import health_bp
from app.routes.contact import contact_bp


def create_app():
    load_dotenv()

    app = Flask(__name__)

    app.config["BREVO_API_KEY"] = os.getenv("BREVO_API_KEY")
    app.config["BREVO_SENDER_EMAIL"] = os.getenv("BREVO_SENDER_EMAIL")
    app.config["MAIL_USERNAME"] = os.getenv("MAIL_USERNAME")

    allowed_origins = ["http://localhost:5173"]

    frontend_url = os.getenv("FRONTEND_URL")

    if frontend_url:
        allowed_origins.append(frontend_url)

    CORS(
        app,
        resources={
            r"/api/*": {
                "origins": allowed_origins
            }
        }
    )

    app.register_blueprint(health_bp, url_prefix="/api")
    app.register_blueprint(contact_bp, url_prefix="/api")

    return app