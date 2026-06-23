from django.db import models
from procurement.order.models import Order, OrderItem
from django.db.models import Sum
from django.utils import timezone
from django.conf import settings

class InvoiceStatus(models.TextChoices):
    DRAFT = "draft", "Draft"
    SENT = "sent", "Sent"
    VIEWED = "viewed", "Viewed"
    PAID = "paid", "Paid"


class Invoice(models.Model):
    order = models.OneToOneField(
        Order,
        on_delete=models.PROTECT,
        related_name="invoice"
    )

    invoice_number = models.CharField(max_length=50, unique=True)
    created_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT, null=True)
    status = models.CharField(
        max_length=20,
        choices=InvoiceStatus.choices,
        default=InvoiceStatus.DRAFT
    )

    sent_at = models.DateTimeField(null=True, blank=True)
    paid_at = models.DateTimeField(null=True, blank=True)

    subtotal = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    total = models.DecimalField(max_digits=12, decimal_places=2, default=0)

    notes = models.TextField(blank=True, null=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def update_totals(self):
        subtotal = self.items.aggregate(
            total = Sum("total_price")
        )["total"] or 0
        self.subtotal = subtotal
        self.total = subtotal
        self.save(update_fields=["subtotal","total"])

    def save(self, *args, **kwargs):
        if not self.invoice_number:
            year = timezone.now().year
            last_invoice = Order.objects.filter(index__endswith=str(year)).order_by("id").last()
            if last_invoice and last_invoice.index:
                last_number = int(last_invoice.index.split("-")[1])
                new_number = last_number + 1
            else:
                new_number = 1
            self.invoice_number = f"INV-{str(new_number).zfill(3)}-{year}"
        super().save(*args, **kwargs)

    def __str__(self):
        return self.invoice_number
    
class InvoiceItem(models.Model):
    invoice = models.ForeignKey(Invoice, on_delete=models.CASCADE, related_name="items")
    order_item = models.ForeignKey(OrderItem, on_delete=models.PROTECT, null=True, blank=True)
    item_name = models.CharField(max_length=255, null=True, blank=True)
    quantity = models.PositiveIntegerField()
    unit_price = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0,
    )
    total_price = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0,
        editable=False
    )

    def save(self, *args, **kwargs):
        self.total_price = self.quantity * self.unit_price
        super().save(*args, **kwargs)

        if self.invoice:
            self.invoice.update_totals()