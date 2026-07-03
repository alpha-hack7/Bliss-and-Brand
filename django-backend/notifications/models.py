from django.conf import settings
from django.db import models


class NotificationType(models.TextChoices):
    MESSAGE = "message"
    NEW_RFQ = "new_rfq"
    QUOTATION_SUBMITTED = "quotation_submitted"
    QUOTATION_ACCEPTED = "quotation_accepted"
    QUOTATION_AWARDED = "quotation_awarded"
    QUOTATION_REJECTED = "quotation_rejected"
    ORDER_APPROVED = "order_approved"
    ORDER_DECLINED = "order_declined"
    INVOICE = "invoice"
    SYSTEM = "system"


class Notification(models.Model):
    recipient = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    title = models.CharField(max_length=100)
    message = models.TextField()
    notification_type = models.CharField(
        max_length=50,
        choices=NotificationType.choices,
        default=NotificationType.MESSAGE,
    )
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    link = models.CharField(max_length=255, blank=True)

    def __str__(self):
        return self.title


class SystemNotification(models.Model):
    title = models.CharField(max_length=100)
    message = models.TextField()
    link = models.CharField(max_length=255, blank=True)
    notification_type = models.CharField(
        max_length=50,
        choices=NotificationType.choices,
        default=NotificationType.SYSTEM,
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
