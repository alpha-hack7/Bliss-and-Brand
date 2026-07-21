import logging

from allauth.account.models import EmailAddress
from dj_rest_auth.registration.serializers import RegisterSerializer
from django.contrib.auth import get_user_model
from rest_framework import serializers
from rest_framework.exceptions import AuthenticationFailed
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

logger = logging.getLogger(__name__)
User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["username", "role", "email", "first_name", "last_name"]


class CustomRegisterSerializer(RegisterSerializer):
    role = serializers.CharField(required=True)

    def get_cleaned_data(self):
        data = super().get_cleaned_data()
        data["role"] = self.validated_data.get("role", "")
        return data


class UpdateUserInfo_Serializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["email", "role", "first_name", "last_name", "username"]
        read_only_fields = ["email", "role"]

    def validate_username(self, value):
        if User.objects.filter(username=value).exclude(pk=self.instance.pk).exists():
            logger.warning("Attempt to use existing Username by '%s'", value)
            raise serializers.ValidationError("This username is already taken.")
        return value


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)

        verified = EmailAddress.objects.filter(user=self.user, verified=True).exists()

        if not verified:
            logger.warning("Attempted Login by unverified email by '%s'", self.user)
            raise AuthenticationFailed("Please verify your email before logging in.")

        return data
