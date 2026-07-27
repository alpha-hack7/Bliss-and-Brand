from allauth.account.models import EmailAddress, EmailConfirmation


def deactivate_user(user):
    user.is_active = False
    user.save()


def send_verification_email(request, user):
    email_address, _ = EmailAddress.objects.get_or_create(
        user=user,
        defaults={
            "email": user.email,
            "primary": True,
            "verified": False,
        },
    )

    email_confirmation = EmailConfirmation.create(email_address)
    email_confirmation.send(request, signup=True)
