"""
URL configuration for backend project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""

from accounts.views import (
    CustomTokenObtainPairView,
    request_password_reset,
    resend_verification_email,
    reset_password_confirm,
)
from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from rest_framework_simplejwt.views import (
    TokenRefreshView,
)

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("accounts.urls")),
    path("message/", include("message.urls")),
    path("accounts/", include("allauth.urls")),
    path(
        "auth/resend-verification/",
        resend_verification_email,
        name="resend-verification-email",
    ),
    path(
        "auth/request-password-reset/",
        request_password_reset,
        name="request-password-reset",
    ),
    path(
        "auth/reset-password-confirm/",
        reset_password_confirm,
        name="reset-password-confirm",
    ),
    path("api/auth/", include("dj_rest_auth.urls")),
    path("api/auth/registration/", include("dj_rest_auth.registration.urls")),
    path("procurement/", include("procurement.urls")),
    path("notifications/", include("notifications.urls")),
    # JWT Authentication urls -> authenticates users same as login
    path(
        "api/token/",
        CustomTokenObtainPairView.as_view(),
        name="token_obtain_pair",
    ),
    path("api/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
]
urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
