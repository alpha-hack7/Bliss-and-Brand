from django.contrib.auth import get_user_model

from .models import Notification, NotificationType

User = get_user_model()


def create_notification(recipient, title, message, notification_type, link=""):
    Notification.objects.create(
        recipient=recipient,
        title=title,
        message=message,
        notification_type=notification_type,
        link=link,
    )


def broadcast_system_notification(system_notification):
    users = User.objects.filter(is_active=True)

    notifications = []

    for user in users:
        if user.role == "client":
            link = "/dashboard/client"
        elif user.role == "supplier":
            link = "/dashboard/supplier"
        else:
            link = ""

        notifications.append(
            Notification(
                recipient=user,
                title=system_notification.title,
                message=system_notification.message,
                notification_type=NotificationType.SYSTEM,
                link=link,
            )
        )

    Notification.objects.bulk_create(notifications)
