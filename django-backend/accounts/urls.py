from django.urls import path

from . import views

urlpatterns = [
    # path("signup/", views.Register),
    path("me/", views.me),
    path("user-info/", views.user_settings),
    path("logout/", views.logout),
    path("delete/", views.delete_account, name="deactivate_account"),
    path("contact/", views.contact_form_message, name="contact_form_message"),
]
