from django.urls import path

from . import views

urlpatterns = [
    path("me/", views.me),
    path("user-info/", views.user_settings),
    path("logout/", views.logout),
    path("login/", views.login, name="login"),
    path("register/", views.register, name="register"),
    path("delete/", views.delete_account, name="deactivate_account"),
    path("contact/", views.contact_form_message, name="contact_form_message"),
]
