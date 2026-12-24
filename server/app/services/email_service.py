import requests
from flask import current_app


def send_contact_email(name, email, subject, message):
    api_key = current_app.config["BREVO_API_KEY"]
    sender_email = current_app.config["BREVO_SENDER_EMAIL"]
    recipient_email = current_app.config["MAIL_USERNAME"]

    payload = {
        "sender": {
            "name": "Josephine Njuguna",
            "email": sender_email
        },
        "to": [
            {"email": recipient_email}
        ],
        "replyTo": {
            "email": email,
            "name": name
        },
        "subject": f"Portfolio Contact: {subject}",
        "textContent": (
            "You have received a new message through your portfolio.\n\n"
            f"Name: {name}\n"
            f"Email: {email}\n"
            f"Subject: {subject}\n\n"
            f"Message:\n{message}"
        )
    }

    response = requests.post(
        "https://api.brevo.com/v3/smtp/email",
        headers={
            "accept": "application/json",
            "api-key": api_key,
            "content-type": "application/json"
        },
        json=payload,
        timeout=20
    )

    if not response.ok:
        current_app.logger.error(
            "Brevo API error %s: %s",
            response.status_code,
            response.text
        )

    response.raise_for_status()