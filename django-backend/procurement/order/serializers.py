from rest_framework import serializers
from .models import Order, OrderItem
from django.db.models import Sum

class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = "__all__"

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    quotation_index = serializers.CharField(source="quotation.index")
    rfq_index = serializers.CharField(source="quotation.rfq.index")
    supplier = serializers.CharField(source="quotation.supplier.username")
    class Meta:
        model = Order
        fields = "__all__"
        read_only_fields = ["index",
                            "date-created",
                            "quotation_index",
                            "rfq_index",
                            "supplier",
                            "id",
                            "status",
                            "delivery_status",
                            "created_by",
                            "quotation",
                            
                            "items"
                            ]
   

class OrderDetailSerializer(serializers.ModelSerializer):
    subtotal = serializers.SerializerMethodField()
    items = OrderItemSerializer(many=True, read_only=True)
    expected_delivery_date = serializers.CharField(source="quotation.rfq.deadline")
    client_name=serializers.CharField(source="created_by.username")
    quotation_index = serializers.CharField(source="quotation.index")
    class Meta:
        model = Order
        fields = [
            'index',
            'delivery_status',
            'date_created',
            'client_name',
            'quotation_index',
            'items',
            "subtotal",
            'delivery_address',
            'expected_delivery_date',
           
        ]
    def get_subtotal(self, obj):
        return obj.items.aggregate(
            total=Sum("total_price")
        )["total"] or 0
    
