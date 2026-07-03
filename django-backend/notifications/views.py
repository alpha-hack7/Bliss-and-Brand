from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Notification
from .serializers import NotificationSerializer


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def notifications(request):
    queryset = Notification.objects.filter(recipient=request.user)

    count = queryset.filter(is_read=False).count()
    serializer = NotificationSerializer(queryset.order_by("-created_at"), many=True)
    return Response({"notifications": serializer.data, "notifications_count": count})


@api_view(["PATCH"])
@permission_classes([IsAuthenticated])
def mark_notification_read(request, pk):
    try:
        notification = Notification.objects.get(pk=pk, recipient=request.user)
    except Notification.DoesNotExist:
        return Response(
            {"error": "Notification Not Found"}, status=status.HTTP_404_NOT_FOUND
        )

    if not notification.is_read:
        notification.is_read = True
        notification.save(update_fields=["is_read"])
    return Response(
        {"message": "Notification marked as read"}, status=status.HTTP_200_OK
    )


@api_view(["PATCH"])
@permission_classes([IsAuthenticated])
def mark_all_notifications_read(request):
    updated = Notification.objects.filter(recipient=request.user, is_read=False).update(
        is_read=True
    )
    return Response(
        {"message": "Notifications marked as read.", "updated": updated},
        status=status.HTTP_200_OK,
    )


@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def delete_notification(request, pk):
    try:
        notification = Notification.objects.get(pk=pk, recipient=request.user)
    except Notification.DoesNotExist:
        return Response(
            {"error": "Notification not Found"}, status=status.HTTP_404_NOT_FOUND
        )
    notification.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)
