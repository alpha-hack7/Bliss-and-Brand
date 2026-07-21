import logging

from django.db.models import Q
from django.shortcuts import get_object_or_404
from procurement.permissions import IsSupplier
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Conversation
from .serializer import (
    ConversationSerializer,
    CreateConversationSerializer,
    MessageSerializer,
    SendMessageSerializer,
)

logger = logging.getLogger(__name__)


@api_view(["POST"])
@permission_classes([IsAuthenticated, IsSupplier])
def create_conversation(request):
    serializer = CreateConversationSerializer(
        data=request.data, context={"request": request}
    )
    serializer.is_valid(raise_exception=True)
    message = serializer.save()
    logger.info("Conversation created")
    return Response(MessageSerializer(message).data, status=status.HTTP_201_CREATED)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def send_message(request, id):
    conversation = get_object_or_404(Conversation, id=id)
    serializer = SendMessageSerializer(
        data=request.data, context={"conversation": conversation, "request": request}
    )
    serializer.is_valid(raise_exception=True)
    message = serializer.save()
    logger.info("Message sent")
    return Response(MessageSerializer(message).data, status=status.HTTP_201_CREATED)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def single_conversation(request, id):
    conversation = get_object_or_404(
        Conversation.objects.filter(Q(client=request.user) | Q(supplier=request.user))
        .select_related("supplier", "client", "rfq")
        .prefetch_related("messages"),
        id=id,
    )

    serializer = MessageSerializer(
        conversation.messages.order_by("created_at"), many=True
    )

    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def all_conversations(request):
    conversations = Conversation.objects.filter(
        Q(client=request.user) | Q(supplier=request.user)
    ).select_related("supplier", "client", "rfq")

    serializer = ConversationSerializer(conversations, many=True)
    return Response(serializer.data)
