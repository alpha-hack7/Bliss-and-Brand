from rest_framework import serializers
from .models import Quotation, QuotationAttachment, QuotationItem


class QuotationItemSerializer(serializers.ModelSerializer):
    item_name = serializers.CharField(source="rfq_item.item_name", read_only=True)

    class Meta:
        model = QuotationItem
        fields = ["item_name", "rfq_item", "quantity", "unit_price", "total_price"]
        read_only_fields = ["total_price"]


class QuotationAttachmentSerializer(serializers.ModelSerializer):
    file = serializers.SerializerMethodField()

    class Meta:
        model = QuotationAttachment
        fields = ["id", "file"]

    def get_file(self, obj):
        request = self.context.get("request")

        if obj.file:
            return request.build_absolute_uri(obj.file.url)
        return None


class QuotationSerializer(serializers.ModelSerializer):
    subtotal = serializers.ReadOnlyField()
    vat_amount = serializers.ReadOnlyField()
    total_amount = serializers.ReadOnlyField()
    items = QuotationItemSerializer(many=True)
    attachments = QuotationAttachmentSerializer(many=True, read_only=True)

    # supplier_name = serializers.CharField(source="supplier.username")
    class Meta:
        model = Quotation
        fields = [
            "subtotal",
            "vat_amount",
            "total_amount",
            #   'supplier_name',
            "status",
            "id",
            "rfq",
            "title",
            "notes",
            "index",
            "valid_until",
            "delivery_time_days",
            "payment_terms",
            "vat_percentage",
            "items",
            "attachments",
        ]
        read_only_fields = ["supplier_name", "rfq"]

    def create(self, validated_data):
        validated_data.pop("supplier", None)
        items_data = validated_data.pop("items")
        request = self.context.get("request")
        quotation = Quotation.objects.create(supplier=request.user, **validated_data)

        quotation_items = [
            QuotationItem(
                quotation=quotation,
                rfq_item=item["rfq_item"],
                item_name=item["rfq_item"].item_name,
                quantity=item["quantity"],
                unit_price=item.get("unit_price", 0),
            )
            for item in items_data
        ]

        QuotationItem.objects.bulk_create(quotation_items)

        return quotation


class QuotationClientSerializer(serializers.ModelSerializer):
    items = QuotationItemSerializer(many=True, read_only=True)
    rfq_index = serializers.CharField(source="rfq.index", read_only=True)
    supplier_name = serializers.CharField(source="supplier.username", read_only=True)

    class Meta:
        model = Quotation
        fields = [
            "id",
            "rfq_index",
            "title",
            "index",
            "status",
            "valid_until",
            "delivery_time_days",
            "payment_terms",
            "supplier_name",
            "items",
            "subtotal",
            "vat_amount",
            "total_amount",
        ]


class QuotationSupplierSerializer(serializers.ModelSerializer):
    items = QuotationItemSerializer(many=True, read_only=True)
    client_name = serializers.CharField(source="rfq.client.username", read_only=True)

    class Meta:
        model = Quotation
        fields = [
            "id",
            "rfq",
            "index",
            "title",
            "notes",
            "client_name",
            "status",
            "valid_until",
            "delivery_time_days",
            "payment_terms",
            "vat_percentage",
            "subtotal",
            "vat_amount",
            "total_amount",
            "items",
        ]
