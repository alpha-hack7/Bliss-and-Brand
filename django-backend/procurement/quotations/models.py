from decimal import Decimal

from django.conf import settings
from django.db import models
from django.utils import timezone

from procurement.rfq.models import RFQ, RFQItem


class QuotationStatus(models.TextChoices):
    SUBMITTED = "submitted", "Submitted"
    ACCEPTED = "accepted", "Accepted"
    REJECTED = "rejected", "Rejected"
    EXPIRED = "expired", "Expired"
    AWARDED = "awarded", "Awarded"


class Quotation(models.Model):
    class Meta:
        ordering = ["-date_created"]

    status = models.CharField(
        max_length=20,
        choices=QuotationStatus.choices,
        default=QuotationStatus.SUBMITTED,
    )
    supplier = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name="quotations"
    )
    rfq = models.ForeignKey(RFQ, on_delete=models.PROTECT, related_name="quotations")
    # quotation_number
    index = models.CharField(max_length=50, unique=True, blank=True)
    title = models.CharField(max_length=255)
    notes = models.TextField(blank=True)

    vat_percentage = models.DecimalField(max_digits=12, decimal_places=2, default=16.00)
    subtotal = models.DecimalField(
        max_digits=12, decimal_places=2, editable=False, default=0
    )
    total_amount = models.DecimalField(
        max_digits=12, decimal_places=2, editable=False, default=0
    )
    vat_amount = models.DecimalField(
        max_digits=12, decimal_places=2, editable=False, default=0
    )

    valid_until = models.DateField()
    delivery_time_days = models.PositiveIntegerField()
    payment_terms = models.JSONField(default=list, blank=True)
    date_created = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.index:
            year = timezone.now().year
            last_quotation = (
                Quotation.objects.filter(index__endswith=str(year))
                .order_by("id")
                .last()
            )
            if last_quotation and last_quotation.index:
                last_number = int(last_quotation.index.split("-")[1])
                new_number = last_number + 1
            else:
                new_number = 1
            self.index = f"Quote-{str(new_number).zfill(3)}-{year}"
        super().save(*args, **kwargs)

    def update_totals(self):
        subtotal = sum((item.total_price for item in self.items.all()), Decimal("0.00"))
        vat_amount = subtotal * (Decimal(self.vat_percentage) / Decimal("100"))
        total_amount = subtotal + vat_amount

        self.subtotal = subtotal
        self.vat_amount = vat_amount
        self.total_amount = total_amount
        self.save(update_fields=["subtotal", "vat_amount", "total_amount"])

    def __str__(self):
        return self.index


class QuotationItem(models.Model):
    quotation = models.ForeignKey(
        Quotation, on_delete=models.CASCADE, related_name="items"
    )
    rfq_item = models.ForeignKey(RFQItem, on_delete=models.SET_NULL, null=True)
    item_name = models.CharField(max_length=255, null=True)
    quantity = models.PositiveIntegerField()
    unit_price = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0,
    )
    total_price = models.DecimalField(
        max_digits=12, decimal_places=2, default=0, editable=False
    )

    def save(self, *args, **kwargs):
        self.total_price = self.quantity * self.unit_price
        super().save(*args, **kwargs)
        self.quotation.update_totals()


class QuotationAttachment(models.Model):
    quotation = models.ForeignKey(
        Quotation, on_delete=models.CASCADE, related_name="attachments"
    )
    file = models.FileField(upload_to="quotation-attachments/")
    filename = models.CharField(max_length=255, blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if self.file and not self.filename:
            self.filename = self.file.name
        super().save(*args, **kwargs)

    def __str__(self):
        return self.filename or "Quotation Attachment"
