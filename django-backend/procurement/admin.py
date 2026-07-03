from django.contrib import admin

from procurement.invoices.models import Invoice, InvoiceItem
from procurement.order.models import Order, OrderItem
from procurement.quotations.models import Quotation, QuotationAttachment, QuotationItem
from procurement.rfq.models import RFQ, RFQAttachment, RFQItem

admin.site.register(RFQ)
admin.site.register(RFQAttachment)
admin.site.register(RFQItem)
admin.site.register(QuotationItem)
admin.site.register(QuotationAttachment)
admin.site.register(Quotation)
admin.site.register(Order)
admin.site.register(OrderItem)
admin.site.register(Invoice)
admin.site.register(InvoiceItem)
