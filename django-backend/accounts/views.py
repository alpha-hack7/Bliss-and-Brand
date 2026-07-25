import logging
import os

from allauth.account.models import EmailAddress
from django.conf import settings
from django.contrib.auth import get_user_model
from django.contrib.auth.tokens import default_token_generator
from django.core.mail import EmailMessage, send_mail
from django.db import transaction
from django.utils.encoding import force_bytes
from django.utils.http import urlsafe_base64_decode, urlsafe_base64_encode
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.exceptions import ValidationError
from rest_framework.generics import CreateAPIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView

from .serializers import (
    CustomRegisterSerializer,
    CustomTokenObtainPairSerializer,
    UpdateUserInfo_Serializer,
    UserSerializer,
)

# from allauth.account.utils import send_email_confirmation
from .services import deactivate_user

logger = logging.getLogger(__name__)
User = get_user_model()
frontend_url = os.getenv("FRONTEND_URL")


class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer


class CustomRegisterView(CreateAPIView):
    serializer_class = CustomRegisterSerializer
    permission_classes = [AllowAny]

    @transaction.atomic
    def perform_create(self, serializer):
        self.user = serializer.save()

        email_address, _ = EmailAddress.objects.get_or_create(
            user=self.user,
            email=self.user.email,
            defaults={
                "primary": True,
                "verified": False,
            },
        )

        email_address.send_confirmation(self.request)

    def create(self, request, *args, **kwargs):
        logger.info(
            "[AUTH] Registration attempt | email=%s",
            request.data.get("email"),
        )

        try:
            response = super().create(request, *args, **kwargs)

            logger.info(
                "[AUTH] Registration successful | email=%s",
                self.user.email,
            )

            response.data = {
                "message": ("Registration successful. Please verify your email.")
            }

            return response

        except ValidationError:
            logger.warning(
                "[AUTH] Registration validation failed | email=%s",
                request.data.get("email"),
            )
            raise

        except Exception:
            logger.exception(
                "[AUTH] Registration failed | email=%s",
                request.data.get("email"),
            )
            raise


# class CustomRegisterView(RegisterView):
#     def create(self, request, *args, **kwargs):
#         email = request.data.get("email")
#         username = request.data.get("username")
#         try:
#             response = super().create(request, *args, **kwargs)

#             logger.info(
#                 "[AUTH] Registration successful for email '%s'.",
#                 email,
#             )
#             return response
#         except ValidationError:
#             if User.objects.filter(email__iexact=email).exists():
#                 logger.warning(
#                     "Duplicate (email) registration attempt for email '%s'.", email
#                 )
#                 raise ValidationError("An account with this email already exists.")
#             if User.objects.filter(username__iexact=username).exists():
#                 logger.warning(
#                     "Duplicate (username) registration attempt for email '%s'.", email
#                 )
#                 raise ValidationError("An account with this email already exists.")

#         except Exception:
#             logger.exception(
#                 "[AUTH] Registration failed for email '%s'.",
#                 request.data.get("email"),
#             )
#             raise

#     def save(self, request):
#         try:
#             user = super().save(request)

#             user.role = request.data.get("role")
#             user.save()

#             logger.info(
#                 "User '%s' (%s) registered successfully as %s.",
#                 user.username,
#                 user.email,
#                 user.role,
#             )

#             return user

#         except Exception:
#             logger.exception(
#                 "Registration failed for email '%s'.",
#                 self.validated_data.get("email"),
#             )
#             raise


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def me(request):
    serializer = UserSerializer(request.user)
    return Response(serializer.data)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated])
def user_settings(request):
    serializer = UpdateUserInfo_Serializer(
        request.user, data=request.data, partial=True
    )

    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(["POST"])
@permission_classes([AllowAny])
def resend_verification_email(request):
    email = request.data.get("email")
    if not email:
        logger.warning("Wrong email '%s' entered for verification", email)
        return Response(
            {"error": "Email is required"}, status=status.HTTP_400_BAD_REQUEST
        )
    try:
        email_address = EmailAddress.objects.get(email=email)
        if email_address.verified:
            return Response(
                {"message": "Email is already verified"},
                status=status.HTTP_400_BAD_REQUEST,
            )
        email_address.send_confirmation(request)
        logger.info("Verification sent to email: '%s'", email)
        return Response(
            {"message": "Verification email sent successfully"},
            status=status.HTTP_200_OK,
        )
    except EmailAddress.DoesNotExist:
        logger.warning("No account found for email: '%s'", email)
        return Response(
            {"error": "No account found with this email"},
            status=status.HTTP_404_NOT_FOUND,
        )


@api_view(["POST"])
@permission_classes([AllowAny])
def request_password_reset(request):
    email = request.data.get("email")

    try:
        user = User.objects.get(email=email)
    except User.DoesNotExist:
        logger.warning("User for email '%s' not found", email)
        return Response(
            {"message": "If an account exists, reset link has been sent."},
            status=status.HTTP_200_OK,
        )

    uid = urlsafe_base64_encode(force_bytes(user.pk))
    token = default_token_generator.make_token(user)

    reset_link = f"{frontend_url}reset-password/{uid}/{token}"

    send_mail(
        subject="Reset your password",
        message=f"Click here to reset your password: {reset_link}",
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[email],
    )
    logger.info("If email '%s' exists, reset link has been sent", email)
    return Response(
        {"message": "If an account exists, reset link has been sent."},
        status=status.HTTP_200_OK,
    )


@api_view(["POST"])
@permission_classes([AllowAny])
def reset_password_confirm(request):
    uid = request.data.get("uid")
    token = request.data.get("token")
    password = request.data.get("password")

    try:
        uid = urlsafe_base64_decode(uid).decode()
        user = User.objects.get(pk=uid)
    except (ValueError, TypeError):
        return Response({"error": "Invalid link"}, status=status.HTTP_400_BAD_REQUEST)

    if not default_token_generator.check_token(user, token):
        return Response(
            {"error": "Invalid or expired token"}, status=status.HTTP_400_BAD_REQUEST
        )
    user.set_password(password)
    user.save()
    return Response({"message": "Password reset successful"})


@api_view(["POST"])
def logout(request):
    try:
        refresh_token = request.data["refresh"]
        token = RefreshToken(refresh_token)
        token.blacklist()
        logger.info("User '%s' logged out", request.user.username)
        return Response({"message": "Logged Out"})
    except Exception:
        logger.error("User '%s' failed to logged out", request.user.username)
        return Response({"error": "Invalid token"}, status=status.HTTP_400_BAD_REQUEST)


@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def delete_account(request):
    deactivate_user(request.user)
    logger.info("User '%s' deactivated their account", request.user.username)
    return Response({"message": "Account Deactivated"})


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def update_user_info(request):
    serializer = UpdateUserInfo_Serializer(
        data=request.data, context={"request": request}
    )
    if serializer.is_valid(raise_exception=True):
        serializer.save()
        logger.info("User '%s' updated their user info", request.user.username)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["POST"])
@permission_classes([AllowAny])
def contact_form_message(request):
    name = request.data.get("name")
    email = request.data.get("email")
    message = request.data.get("message")

    if not name or not email or not message:
        logger.warning("Contact email not sent: Lacking name, email or message")
        return Response(
            {"error": "Name, email, and message are required."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    email_message = EmailMessage(
        subject=f"Contact Form Message from {name}",
        from_email=email,
        to=[settings.DEFAULT_FROM_EMAIL],
        reply_to=[email],
    )
    email_message.body = f"""
    New contact form submission:

    Name: {name}
    Email: {email}
    Message: {message}
    """
    email_message.send()
    logger.info("Contact Form message sent successfully from '%s'", email)
    return Response(
        {"message": "Your message has been sent successfully."},
        status=status.HTTP_200_OK,
    )
