from django.conf import settings
from django.db import models
from django.utils import timezone


class RFQStatus(models.TextChoices):
    DRAFT = "draft", "Draft"
    OPEN = "open", "Open"
    CLOSED = "closed", "Closed"
    CANCELLED = "cancelled", "Cancelled"


class RFQ(models.Model):
    class Meta:
        ordering = ["-date_created"]

    client = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name="rfqs"
    )
    index = models.CharField(max_length=50, unique=True, blank=True)
    title = models.CharField(max_length=255)
    category = models.CharField(max_length=255)
    location = models.CharField(max_length=255)
    status = models.CharField(
        max_length=20, choices=RFQStatus.choices, default=RFQStatus.OPEN
    )
    deadline = models.DateTimeField()
    budget_max = models.DecimalField(max_digits=12, decimal_places=2)
    budget_min = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    requirements = models.JSONField(default=dict, blank=True)
    date_created = models.DateTimeField(auto_now_add=True, null=True)

    def save(self, *args, **kwargs):
        if not self.index:
            year = timezone.now().year
            last_rfq = (
                RFQ.objects.filter(index__endswith=str(year)).order_by("id").last()
            )
            if last_rfq and last_rfq.index:
                last_number = int(last_rfq.index.split("-")[1])
                new_number = last_number + 1
            else:
                new_number = 1
            self.index = f"RFQ-{str(new_number).zfill(3)}-{year}"
        super().save(*args, **kwargs)

    def __str__(self):
        return self.index


class RFQAttachment(models.Model):
    rfq = models.ForeignKey(RFQ, on_delete=models.CASCADE, related_name="attachments")
    file = models.FileField(upload_to="rfq-attachments/")
    filename = models.CharField(max_length=255, blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if self.file and not self.filename:
            self.filename = self.file.name
        super().save(*args, **kwargs)

    def __str__(self):
        return self.filename or "RFQ Attachment"


class RFQItem(models.Model):
    rfq = models.ForeignKey(RFQ, on_delete=models.CASCADE, related_name="items")
    item_name = models.CharField(max_length=255)
    quantity = models.PositiveIntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)
    description = models.TextField(default="Description for RFQ Item")

    def __str__(self):
        return self.item_name
