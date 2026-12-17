from flask import current_app
from flask_mail import Message

from app.services.mail import mail


def send_contact_email(name, email, subject, message):
    email_message = Message(
        subject=f"Portfolio Contact: {subject}",
        recipients=[current_app.config["MAIL_USERNAME"]],
        body=f"""
You have received a new message through your portfolio.

Name: {name}
Email: {email}
Subject: {subject}

Message:
{message}
        """,
        reply_to=email
    )

    mail.send(email_message)