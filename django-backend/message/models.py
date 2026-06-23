from django.db import models
from django.conf import settings
from procurement.rfq.models import RFQ

User = settings.AUTH_USER_MODEL

class Conversation(models.Model):
    class Meta:
        ordering = ["created_at"]
        constraints = [
            models.UniqueConstraint(
                fields=["client", "supplier"],
                name="unique_conversation_per_context"
            )
        ]
    supplier = models.ForeignKey(User, on_delete=models.PROTECT, related_name="supplier_conversations")
    client = models.ForeignKey(User, on_delete=models.PROTECT, related_name="client_conversations")
    rfq = models.ForeignKey(RFQ, on_delete=models.PROTECT, null=False, related_name="conversations")
    created_at = models.DateTimeField(auto_now_add=True)
    

class Message(models.Model):
    class Meta:
        ordering = ["created_at"]
        indexes = [
            models.Index(fields=["conversation", "created_at"]),
            models.Index(fields=["sender"]),
        ]
    conversation = models.ForeignKey(Conversation, on_delete=models.CASCADE, related_name="messages")
    sender = models.ForeignKey(User, on_delete=models.PROTECT)
    content=models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)