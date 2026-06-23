from dj_rest_auth.registration.serializers import RegisterSerializer
from rest_framework import serializers
from django.contrib.auth import authenticate, get_user_model

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['username','role', 'email']

class CustomRegisterSerializer(RegisterSerializer):
    role = serializers.CharField(required=True)

    def get_cleaned_data(self):
        data = super().get_cleaned_data()
        data["role"] = self.validated_data.get("role", "")
        return data

    def custom_signup(self, request, user):
        user.role = self.validated_data['role']
        user.save()

    def save(self, request):
        user = super().save(request)
        user.role = self.validated_data["role"]
        user.save()
        return user
# class RegisterSerializer(serializers.Serializer):
#     username = serializers.CharField()
#     email = serializers.EmailField()
#     password = serializers.CharField(write_only=True, min_length=6)
#     role = serializers.ChoiceField(choices=["client", "supplier"])

#     def validate_email(self, value):
#         if User.objects.filter(email=value).exists():
#             raise serializers.ValidationError("Email already exists")
#         return value
    
#     def validate_username(self, value):
#         if User.objects.filter(username=value).exists():
#             raise serializers.ValidationError("Username already exists")
#         return value
    
#     def create(self, validated_data): 
#         password = validated_data.pop("password")
#         return User.objects.create_user(password=password,**validated_data)
    
# class LoginSerializer(serializers.Serializer):
#     username = serializers.CharField()
#     password = serializers.CharField()

#     def validate(self, data):
#         user = authenticate(
#             username=data["username"],
#             password=data["password"]
#         )

#         if not user:
#             raise serializers.ValidationError("Invalid Credentials")
        
#         data["user"] = user
#         return data

class UpdateUserInfo_Serializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["first_name", "last_name", "username", "email"]
    
    def create(self, validated_data):
        request = self.context["request"]

        user = User.objects.filter(username=request.user)
        user.first_name = validated_data["first_name"]
        user.last_name = validated_data["last_name"]
        