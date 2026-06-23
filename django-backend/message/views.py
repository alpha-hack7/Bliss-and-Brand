from django.shortcuts import get_object_or_404
from rest_framework.decorators import permission_classes, api_view
from rest_framework.permissions import IsAuthenticated
from procurement.permissions import IsSupplier, IsClient
from rest_framework.response import Response
from rest_framework import status
from .serializer import SendMessageSerializer, MessageSerializer, ConversationSerializer, CreateConversationSerializer
from .models import Conversation
from django.db.models import Q

@api_view(["POST"])
@permission_classes([IsAuthenticated, IsSupplier])
def create_conversation(request):
    serializer = CreateConversationSerializer(data=request.data, context={"request": request})
    if serializer.is_valid():
        message = serializer.save()
        return Response(MessageSerializer(message).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def send_message(request, id):
    conversation = get_object_or_404(Conversation, id=id)
    serializer =  SendMessageSerializer(data=request.data,context={"conversation": conversation, "request":request})
    if serializer.is_valid():
        serializer.save() 
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def single_conversation(request, id):
    conversation = get_object_or_404(
        Conversation.objects.filter(
            Q(client=request.user) | Q(supplier=request.user),
            Q(id=id)
        ),
    )

    serializer = MessageSerializer(
        conversation.messages.order_by("created_at"),
        many=True
    )

    return Response(serializer.data)

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def all_conversations(request):
    conversations = Conversation.objects.filter(
            Q(client=request.user) | Q(supplier=request.user)
        )

    serializer = ConversationSerializer(conversations, many=True)
    return Response(serializer.data)
