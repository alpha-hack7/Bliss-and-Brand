from allauth.account.adapter import DefaultAccountAdapter
from django.conf import settings
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string


class CustomAccountAdapter(DefaultAccountAdapter):
    def get_email_confirmation_url(self, request, emailconfirmation):
        key = emailconfirmation.key
        url = f"{settings.FRONTEND_URL}/verify-email?key={key}"
        return url

    def send_mail(self, template_prefix, email, context):
        subject = render_to_string(f"{template_prefix}_subject.txt", context).strip()
        text_body = render_to_string(f"{template_prefix}_message.txt", context)
        html_body = render_to_string(f"{template_prefix}_message.html", context)
        msg = EmailMultiAlternatives(
            subject,
            text_body,
            self.get_from_email(),
            [email],
        )
        msg.attach_alternative(html_body, "text/html")
        try:
            msg.send()
        except Exception as e:
            import logging

            logging.exception(e)

    def render_mail(self, template_prefix, email, context):
        msg = super().render_mail(template_prefix, email, context)
        if msg.alternatives:
            html_content = msg.alternatives[0][0]
            msg.body = html_content
        return msg
