import logging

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
from procurement.rfq.models import RFQ, RFQStatus

from .models import Quotation, QuotationAttachment, QuotationStatus
from .serializers import (
    QuotationClientSerializer,
    QuotationSerializer,
    QuotationSupplierSerializer,
)

logger = logging.getLogger(__name__)


@api_view(["POST"])
@permission_classes([IsAuthenticated, IsSupplier])
def submit_quotation(request, id):
    rfq = get_object_or_404(RFQ, id=id)

    if rfq.status != RFQStatus.OPEN:
        return Response({"error": "RFQ not open"}, status=status.HTTP_400_BAD_REQUEST)
    serializer = QuotationSerializer(data=request.data, context={"request": request})
    serializer.is_valid(raise_exception=True)
    with transaction.atomic():
        quotation = serializer.save(supplier=request.user, rfq=rfq, status="submitted")
        files = request.FILES.getlist("files")
        QuotationAttachment.objects.bulk_create(
            [QuotationAttachment(file=file, quotation=quotation) for file in files]
        )
        create_notification(
            recipient=rfq.client,
            title="New Quotation Received",
            message=f"A new quotation has been submitted for your RFQ '{rfq.title}'.",
            notification_type=NotificationType.QUOTATION_SUBMITTED,
            link="/dashboard/client/",
        )
        logger.info("Submit Quotation Notification Created")
        logger.info("Quotation %s Submitted", id)
        return Response(
            QuotationSerializer(quotation).data, status=status.HTTP_201_CREATED
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsClient])
def client_quotations(request):
    quotations = (
        Quotation.objects.filter(rfq__client=request.user)
        .select_related("supplier", "rfq")
        .prefetch_related("items")
    )

    results = paginate_queryset(
        request=request,
        queryset=quotations,
        serializer_class=QuotationClientSerializer,
        context={"request": request},
        page_size=3,
    )
    results.data["open_count"] = quotations.count()
    logger.info("All Client Quotations fetched")
    return results


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def supplier_quotations(request):
    quotations = (
        Quotation.objects.filter(supplier=request.user)
        .select_related("rfq__client")
        .prefetch_related("items")
    )
    accepted_quotations = Quotation.objects.filter(
        status=QuotationStatus.ACCEPTED
    ).count()
    serializer = QuotationSupplierSerializer(quotations, many=True)

    logger.info("All Supplier Quotations fetched")
    return Response(
        {
            "count": quotations.count(),
            "accepted_quotations_count": accepted_quotations,
            "results": serializer.data,
        }
    )


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def single_quotation(request, id):
    quotation = get_object_or_404(
        Quotation.objects.select_related(
            "rfq", "rfq__client", "supplier"
        ).prefetch_related("items"),
        id=id,
    )

    user = request.user
    is_supplier = quotation.supplier == user
    is_client = quotation.rfq.client == user

    if not (is_supplier or is_client):
        logger.warning("Forbidden view of quotation by '%s'", user)
        return Response(
            {"detail": "You do not have permission to view this quotation."},
            status=status.HTTP_403_FORBIDDEN,
        )

    if is_supplier:
        serializer = QuotationSupplierSerializer(quotation)
    else:
        serializer = QuotationClientSerializer(quotation)

    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated, IsClient])
def reject_quotation(request, id):
    quotation = get_object_or_404(
        Quotation.objects.prefetch_related("items", "attachments"), id=id
    )
    if quotation.status == QuotationStatus.AWARDED:
        logger.warning(
            "Attempted rejection of awarded quotation by '%s'", request.user.email
        )
        return Response(
            {"error": "Cannot reject an awarded quotation."},
            status=status.HTTP_400_BAD_REQUEST,
        )
    if quotation.status == QuotationStatus.REJECTED:
        logger.error("Attempted rejection of alread rejected quotation")
        return Response(
            {"error": "Quotation is already rejected."},
            status=status.HTTP_400_BAD_REQUEST,
        )
    quotation.status = QuotationStatus.REJECTED
    quotation.save(update_fields=["status"])
    serializer = QuotationSerializer(quotation)
    logger.info("Quotation %s Rejected by '%s'", id, request.user.email)
    create_notification(
        recipient=quotation.supplier,
        title="Quotation Rejected",
        message=f"Your quotation for RFQ '{quotation.rfq.title}' has been rejected.",
        notification_type=NotificationType.QUOTATION_REJECTED,
        link="/dashboard/supplier/",
    )
    logger.info("Reject Quotation Notification Created")
    return Response(serializer.data)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated, IsClient])
def accept_quotation(request, id):
    quotation = get_object_or_404(
        Quotation.objects.prefetch_related("items", "attachments"), id=id
    )
    if quotation.status == QuotationStatus.AWARDED:
        logger.error("Attempted quotation acceptance for already awarded quotation")
        return Response(
            {"error": "Quotation is already awarded."},
            status=status.HTTP_400_BAD_REQUEST,
        )
    quotation.status = QuotationStatus.ACCEPTED
    quotation.save(update_fields=["status"])
    serializer = QuotationSerializer(quotation)
    logger.info("Quotation %s Accepted by '%s'", id, request.user.email)
    create_notification(
        recipient=quotation.supplier,
        title="Quotation Accepted",
        message=f"Your quotation for RFQ '{quotation.rfq.title}' has been accepted.",
        notification_type=NotificationType.QUOTATION_ACCEPTED,
        link="/dashboard/supplier/",
    )
    logger.info("Accepted Quotation Notification Created")
    return Response(serializer.data)
