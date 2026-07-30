import logging

import requests
from allauth.account.adapter import DefaultAccountAdapter
from django.conf import settings
from django.template.loader import render_to_string

logger = logging.getLogger(__name__)


class CustomAccountAdapter(DefaultAccountAdapter):
    def get_email_confirmation_url(self, request, emailconfirmation):
        key = emailconfirmation.key
        url = f"{settings.FRONTEND_URL}/verify-email?key={key}"
        logger.warning(url)
        logger.warning("FRONTEND_URL: %r", settings.FRONTEND_URL)
        return url

    def send_mail(self, template_prefix, email, context):
        subject = render_to_string(
            f"{template_prefix}_subject.txt",
            context,
        ).strip()

        text_body = render_to_string(
            f"{template_prefix}_message.txt",
            context,
        )

        html_body = render_to_string(
            f"{template_prefix}_message.html",
            context,
        )

        headers = {
            "accept": "application/json",
            "content-type": "application/json",
            "api-key": settings.BREVO_API_KEY,
        }

        payload = {
            "sender": {
                "name": settings.DEFAULT_FROM_NAME,
                "email": settings.DEFAULT_FROM_EMAIL,
            },
            "to": [
                {
                    "email": email,
                }
            ],
            "subject": subject,
            "htmlContent": html_body,
            "textContent": text_body,
        }
        print(settings.DEFAULT_FROM_EMAIL)
        print(settings.DEFAULT_FROM_NAME)
        try:
            response = requests.post(
                "https://api.brevo.com/v3/smtp/email",
                headers=headers,
                json=payload,
                timeout=15,
            )
            if not response.ok:
                logger.error("Status: %s", response.status_code)
                logger.error("Headers: %s", response.headers)
                logger.error("Response: %s", response.text)
                logger.error("Payload: %s", payload)

            response.raise_for_status()

            logger.info(
                "Verification email sent to %s",
                email,
            )

        except requests.RequestException:
            logger.exception(
                "Brevo API failed for %s",
                email,
            )
            raise

    def render_mail(self, template_prefix, email, context):
        msg = super().render_mail(template_prefix, email, context)
        if msg.alternatives:
            html_content = msg.alternatives[0][0]
            msg.body = html_content
        return msg
