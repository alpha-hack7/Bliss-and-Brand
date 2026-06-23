from rest_framework import serializers
from .models import RFQ,RFQItem, RFQAttachment


class RFQAttachmentSerializer(serializers.ModelSerializer):
    file = serializers.SerializerMethodField()
    class Meta:
        model = RFQAttachment
        fields = ['id', 'file']
    def get_file(self, obj):
        request = self.context.get("request")

        if obj.file:
            return request.build_absolute_uri(obj.file.url)
        return None
class RFQItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = RFQItem
        fields = ["id","quantity", "item_name", "description"]
class RFQSerializer(serializers.ModelSerializer):
    client = serializers.CharField(
        source="client.username",
        read_only=True
    )
    items = RFQItemSerializer(many=True, read_only=True)
    attachments = RFQAttachmentSerializer(many=True, read_only=True)
    class Meta:
        model= RFQ
        fields = [
            'id',#
            'index',#
            'title',
            'client',
            'category',
            'location',
            'status',#
            'deadline',
            'budget_max',
            'budget_min',
            'items',
            'requirements',
            'attachments'
        ]
        read_only_fields = ['id','index']