from django.urls import path
from . import views

urlpatterns = [
    path("", views.create_conversation, name="create-conversation"),
    path("conversations/", views.all_conversations, name="get-messages"),
    path("conversations/<int:id>/", views.single_conversation, name="get-messages"),
    path("conversations/<int:id>/send/", views.send_message, name="send-message"),
]
