from django.db import models
from django.contrib.auth.models import AbstractUser
from .managers import UserManager

class User(AbstractUser):
    ROLE_CHOICES = (
        ("client", "Client"),
        ("supplier", "Supplier"),
    )
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)
    USERNAME_FIELD= "username"
    REQUIRED_FIELDS = ["email"]

    objects = UserManager()
    
    def __str__(self):
        return self.email
    
