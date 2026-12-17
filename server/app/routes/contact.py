import re

from flask import Blueprint, request, current_app

from app.services.email_service import send_contact_email

contact_bp = Blueprint("contact", __name__)


@contact_bp.route("/contact", methods=["POST"])
def submit_contact():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return {
            "status": "error",
            "message": "A valid JSON request is required."
        }, 400

    name = data.get("name")
    email = data.get("email")
    subject = data.get("subject")
    message = data.get("message")
    fax_number = data.get("website", "")

    if not isinstance(fax_number, str):
        return {
            "status": "error",
            "message": "Invalid form submission."
        }, 400

    if fax_number.strip():
        return {
            "status": "error",
            "message": "Invalid form submission."
        }, 400
    
    if not all(
        isinstance(value, str)
        for value in [name, email, subject, message]
    ):
        return {
            "status": "error",
            "message": "All fields must be text."
        }, 400

    name = name.strip()
    email = email.strip()
    subject = subject.strip()
    message = message.strip()

    if not all([name, email, subject, message]):
        return {
            "status": "error",
            "message": "All fields are required."
        }, 400

    if len(name) > 100 or len(subject) > 150:
        return {
            "status": "error",
            "message": "Name or subject is too long."
        }, 400

    if len(message) > 5000:
        return {
            "status": "error",
            "message": "Message must not exceed 5000 characters."
        }, 400

    email_pattern = r"^[^@\s]+@[^@\s]+\.[^@\s]+$"

    if not re.match(email_pattern, email):
        return {
            "status": "error",
            "message": "Please provide a valid email address."
        }, 400

    try:
        send_contact_email(name, email, subject, message)

        return {
            "status": "success",
            "message": "Your message has been sent successfully!"
        }, 200

    except Exception:
        current_app.logger.exception(
            "Failed to send contact email."
        )

        return {
            "status": "error",
            "message": "Unable to send your message right now. Please try again later."
        }, 500