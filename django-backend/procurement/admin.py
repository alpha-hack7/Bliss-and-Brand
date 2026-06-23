from django.contrib import admin
from procurement.rfq.models import RFQ, RFQAttachment, RFQItem
from procurement.quotations.models import Quotation,QuotationAttachment,QuotationItem

admin.site.register(RFQ)
admin.site.register(RFQAttachment)
admin.site.register(RFQItem)
admin.site.register(QuotationItem)
admin.site.register(QuotationAttachment)
admin.site.register(Quotation)
