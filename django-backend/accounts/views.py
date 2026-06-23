from django.contrib.auth import get_user_model
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework import status
from .serializers import  UserSerializer, UpdateUserInfo_Serializer
from django.utils.http import urlsafe_base64_encode, urlsafe_base64_decode
from django.contrib.auth.tokens import default_token_generator
from django.conf import settings
from django.utils.encoding import force_bytes
from django.core.mail import send_mail
from rest_framework_simplejwt.tokens import RefreshToken
from allauth.account.models import EmailAddress
# from allauth.account.utils import send_email_confirmation
from .services import deactivate_user

User = get_user_model()

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def me(request):
    serializer = UserSerializer(request.user)
    return Response(serializer.data)

@api_view(["POST"])
@permission_classes([AllowAny])
def resend_verification_email(request):
    email = request.data.get("email")
    if not email:
        return Response({"error": "Email is required"}, status=status.HTTP_400_BAD_REQUEST)
    try:
        email_address = EmailAddress.objects.get(email=email)
        if email_address.verified:
            return Response({"message":"Email is already verified"}, status=status.HTTP_400_BAD_REQUEST)
        email_address.send_confirmation(request)
        return Response({"message": "Verification email sent successfully"},status=status.HTTP_200_OK)
    except EmailAddress.DoesNotExist:
        return Response({"error":"No account found with this email"}, status=status.HTTP_404_NOT_FOUND)
    
@api_view(["POST"])
@permission_classes([AllowAny])
def request_password_reset(request):
    email = request.data.get("email")

    try:
        user = User.objects.get(email=email)
        print(user)
    except User.DoesNotExist:
        return Response(
            {"message": "If an account exists, reset link has been sent."},
            status=status.HTTP_200_OK
        )

    uid = urlsafe_base64_encode(force_bytes(user.pk))
    token = default_token_generator.make_token(user)

    reset_link = f"http://localhost:5173/reset-password/{uid}/{token}"
    # reset_link = f"https://bliss-and-brand.vercel.app/reset-password/{uid}/{token}"

    print("ABOUT TO SEND EMAIL")
    send_mail(
        subject="Reset your password",
        message=f"Click here to reset your password: {reset_link}",
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[email],
    )
    print("EMAIL SENT FUNCTION CALLED")

    return Response(
        {"message": "If an account exists, reset link has been sent."},
        status=status.HTTP_200_OK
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
    except: 
        return Response({"error":"Invalid link"}, status=status.HTTP_400_BAD_REQUEST)
    
    if not default_token_generator.check_token(user, token):
        return Response({"error": "Invalid or expired token"}, status=status.HTTP_400_BAD_REQUEST)
    user.set_password(password)
    user.save()
    return Response({"message":"Password reset successful"})

@api_view(["POST"])
def logout(request): 
    try:
        refresh_token = request.data["refresh"]
        token = RefreshToken(refresh_token)
        token.blacklist()
        return Response({"message": "Logged Out"})
    except Exception:
        return Response({"error": "Invalid token"}, status=status.HTTP_400_BAD_REQUEST)

@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def delete_account(request):
    deactivate_user(request.user)
    return Response({"message":"Account Deactivated"})

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def update_user_info(request):
    serializer = UpdateUserInfo_Serializer(data=request.data, context={"request": request})
    if serializer.is_valid(raise_exception=True):
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
