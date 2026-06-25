from procurement.rfq.models import RFQ
from rest_framework import serializers

from .models import Conversation, Message


class ConversationSerializer(serializers.ModelSerializer):
    supplier = serializers.CharField(source="supplier.username", read_only=True)
    supplier_id = serializers.CharField(source="supplier.id", read_only=True)
    client = serializers.CharField(source="client.username", read_only=True)
    client_id = serializers.CharField(source="client.id", read_only=True)
    rfq = serializers.CharField(source="rfq.index", read_only=True)

    class Meta:
        model = Conversation
        fields = [
            "id",
            "supplier",
            "client",
            "supplier_id",
            "client_id",
            "rfq",
            "created_at",
        ]


class MessageSerializer(serializers.ModelSerializer):
    sender = serializers.CharField(source="sender.username", read_only=True)
    sender_id = serializers.CharField(source="sender.id", read_only=True)

    class Meta:
        model = Message
        fields = ["id", "content", "sender", "sender_id", "created_at"]


class CreateConversationSerializer(serializers.ModelSerializer):
    rfq_id = serializers.IntegerField()

    class Meta:
        model = Message
        fields = ["rfq_id", "content"]

    def create(self, validated_data):
        request = self.context["request"]
        rfq = RFQ.objects.get(id=validated_data["rfq_id"])

        validated_data.pop("rfq_id")
        conversation, _ = Conversation.objects.get_or_create(
            supplier=request.user, client=rfq.client, defaults={"rfq": rfq}
        )
        return Message.objects.create(
            conversation=conversation,
            sender=request.user,
            content=validated_data["content"],
        )


class SendMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Message
        fields = ["content"]

    def create(self, validated_data):
        request = self.context["request"]
        conversation = self.context["conversation"]

        return Message.objects.create(
            conversation=conversation,
            sender=request.user,
            content=validated_data["content"],
        )
