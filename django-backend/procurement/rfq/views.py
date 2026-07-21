import logging

from django.contrib.auth import get_user_model
from django.db import transaction
from django.shortcuts import get_object_or_404
from notifications.models import NotificationType
from notifications.services import create_notification
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from procurement.pagination import paginate_queryset
from procurement.permissions import IsClient, IsSupplier

from .models import RFQ, RFQAttachment, RFQItem
from .serializers import RFQSerializer

logger = logging.getLogger(__name__)

User = get_user_model()
suppliers = User.objects.filter(role="supplier")


@api_view(["POST"])
@permission_classes([IsAuthenticated, IsClient])
def create_rfq(request):
    serializer = RFQSerializer(data=request.data)
    items = request.data["items"]

    serializer.is_valid(raise_exception=True)
    with transaction.atomic():
        rfq = serializer.save(client=request.user)
        rfq_items = [
            RFQItem(
                rfq=rfq,
                item_name=item["item_name"],
                quantity=item["quantity"],
                description=item["description"],
            )
            for item in items
        ]
        RFQItem.objects.bulk_create(rfq_items)
        rfq = (
            RFQ.objects.select_related("client")
            .prefetch_related("items", "attachments")
            .get(id=rfq.id)
        )
        for supplier in suppliers:
            create_notification(
                recipient=supplier,
                title="New RFQ received",
                message=f"A new RFQ '{rfq.title}' has been posted.",
                notification_type=NotificationType.NEW_RFQ,
                link="/dashboard/supplier/",
            )
            logger.info("Create RFQ Notification created")
            logger.info("RFQ created")
        return Response(
            RFQSerializer(rfq, context={"request": request}).data,
            status=status.HTTP_201_CREATED,
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["POST"])
@permission_classes([IsAuthenticated, IsClient])
def upload_rfq_attachments(request):
    rfq_id = request.data.get("rfq_id")

    if not rfq_id:
        return Response(
            {"error": "rfq_id is required"}, status=status.HTTP_400_BAD_REQUEST
        )

    rfq = get_object_or_404(RFQ, id=rfq_id, client=request.user)

    files = request.FILES.getlist("attachments")

    created_files = []

    for file in files:
        attachment = RFQAttachment.objects.create(
            rfq=rfq, file=file, filename=file.name
        )
        created_files.append(
            {
                "id": attachment.id,
                "filename": attachment.filename,
                "url": attachment.file.url,
            }
        )

    return Response(
        {"rfq_id": rfq.id, "attachments": created_files}, status=status.HTTP_201_CREATED
    )


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsClient])
def drafts(request):
    rfqs = (
        RFQ.objects.filter(status="draft")
        .select_related("client")
        .prefetch_related("items", "attachments")
    )
    serializer = RFQSerializer(rfqs, many=True, context={"request": request})
    logger.info("All user drafts fetched")
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsClient])
def client_rfqs(request):

    rfqs = (
        RFQ.objects.filter(client=request.user)
        .exclude(status__in=["draft", "cancelled"])
        .select_related("client")
        .prefetch_related("items", "attachments")
    )
    count = rfqs.filter(status="open").count()
    results = paginate_queryset(
        request=request,
        queryset=rfqs,
        serializer_class=RFQSerializer,
        context={"request": request},
        page_size=3,
    )

    results.data["open_count"] = count
    return results


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def single_rfq(request, id):
    base_query = (
        RFQ.objects.filter(id=id)
        .select_related("client")
        .prefetch_related("items", "attachments")
    )
    if request.user.role == "supplier":
        rfq = get_object_or_404(base_query)
    else:
        rfq = get_object_or_404(base_query, client=request.user)
    serializer = RFQSerializer(rfq, context={"request": request})
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated, IsClient])
def close_rfq(request, id):
    rfq = get_object_or_404(
        RFQ.objects.select_related("client").prefetch_related("items", "attachments"),
        id=id,
    )
    rfq.status = "closed"
    rfq.save(update_fields=["status"])
    logger.info("RFQ '%s' closed", id)
    serializer = RFQSerializer(rfq, context={"request": request})
    return Response(serializer.data)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated, IsClient])
def cancel_rfq(request, id):
    rfq = get_object_or_404(
        RFQ.objects.prefetch_related("client").prefetch_related("items", "attachments"),
        id=id,
    )
    rfq.status = "cancelled"
    rfq.save(update_fields=["status"])
    logger.info("RFQ '%s' cancelled", id)
    serializer = RFQSerializer(rfq, context={"request": request})
    return Response(serializer.data)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated, IsClient])
def open_rfq(request, id):
    rfq = get_object_or_404(
        RFQ.objects.select_related("client").prefetch_related("items", "attachments"),
        id=id,
    )
    rfq.status = "open"
    rfq.save(update_fields=["status"])
    logger.info("RFQ '%s' opened", id)
    serializer = RFQSerializer(rfq, context={"request": request})
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsSupplier])
def all_rfqs(request):
    rfqs = (
        RFQ.objects.exclude(status="draft")
        .select_related("client")
        .prefetch_related("items", "attachments")
    )
    count = rfqs.count()
    serializer = RFQSerializer(rfqs, context={"request": request}, many=True)
    return Response({"results": serializer.data, "count": count})
