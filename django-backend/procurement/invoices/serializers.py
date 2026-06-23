from rest_framework import serializers
from .models import Invoice, InvoiceItem


class InvoiceItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = InvoiceItem
        fields = ['item_name','quantity','unit_price','total_price']
class InvoiceSerializer(serializers.ModelSerializer):
    items = InvoiceItemSerializer(many=True, read_only=True)
    client_name = serializers.CharField(source="order.created_by.username", read_only=True)
    delivery_address = serializers.CharField(source="order.delivery_address", read_only=True)
    contact_person = serializers.CharField(source="order.contact_person", read_only=True)
    contact_phone = serializers.CharField(source="order.contact_phone", read_only=True)
    class Meta:
        model = Invoice
        fields = ['id',
            'invoice_number',
            'status',
            'client_name',
            'delivery_address',
            'contact_person',
            'contact_phone',
            'created_at',
            'subtotal',
            'items',
            'notes'
        ]
class CreateInvoiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Invoice
        fields = ["notes"]