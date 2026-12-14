from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

from accounts.views import (
    request_password_reset,
    resend_verification_email,
    reset_password_confirm,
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
]
urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
