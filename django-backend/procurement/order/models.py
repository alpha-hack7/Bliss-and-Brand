from django.db import models
from django.conf import settings
from django.utils import timezone
from django.db.models import Sum
from procurement.quotations.models import Quotation, QuotationItem

class OrderStatus(models.TextChoices):
    PENDING = "pending", "Pending"
    APPROVED = "approved", "Approved"
    DECLINED = "declined", "Declined"
    CANCELLED = "cancelled", "Cancelled"
    EXPIRED = "expired", "Expired"
class Order(models.Model):
    class Meta: 
        ordering = ['-date_created']
    index = models.CharField(max_length=50, unique=True, blank=True)
    created_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name="orders")
    quotation = models.ForeignKey(Quotation, on_delete=models.PROTECT, related_name="quotation")
    date_created= models.DateTimeField(auto_now_add=True, null=True)
    delivery_address = models.CharField(max_length=255)
    delivery_status = models.CharField(choices=OrderStatus.choices, max_length=20, default=OrderStatus.PENDING)
    contact_person = models.CharField(max_length=255, blank=True, null=True)
    contact_phone = models.CharField(max_length=255, default="07*")
    delivery_instructions = models.TextField(blank=True, null=True)
    order_notes = models.TextField(blank=True, null=True)
    subtotal = models.DecimalField(max_digits=12,decimal_places=2, null=True)
    total_amount = models.DecimalField(max_digits=12,decimal_places=2, null=True)

    def update_totals(self):
        subtotal = self.items.aggregate(
            total = Sum("total_price")
        )["total"] or 0
        self.subtotal = subtotal
        self.total = subtotal
        self.save(update_fields=["subtotal","total"])

    def save(self, *args, **kwargs):
        if not self.index:
            year = timezone.now().year
            last_order = Order.objects.filter(index__endswith=str(year)).order_by("id").last()
            if last_order and last_order.index:
                last_number = int(last_order.index.split("-")[1])
                new_number = last_number + 1
            else:
                new_number = 1
            self.index = f"ORD-{str(new_number).zfill(3)}-{year}"
        super().save(*args, **kwargs)

    def __str__(self):
        return self.index
    
class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="items" )
    quote_item = models.ForeignKey(QuotationItem, on_delete=models.SET_NULL, null=True)
    item_name = models.CharField(max_length=255, null=True)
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

        if self.quote_item and self.quote_item.quotation:
            self.quote_item.quotation.update_totals()



