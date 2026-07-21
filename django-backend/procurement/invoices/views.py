import logging

from django.db import transaction
from django.db.models import Q
from django.shortcuts import get_object_or_404
from django.utils import timezone
from notifications.models import NotificationType
from notifications.services import create_notification
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from procurement.order.models import Order, OrderStatus
from procurement.permissions import IsClient, IsSupplier

from .models import Invoice, InvoiceItem, InvoiceStatus
from .serializers import CreateInvoiceSerializer, InvoiceSerializer

logger = logging.getLogger(__name__)


@api_view(["POST"])
@permission_classes([IsAuthenticated, IsSupplier])
def create_invoice(request, id):
    order = get_object_or_404(Order.objects.prefetch_related("items"), id=id)

    if order.delivery_status != OrderStatus.APPROVED:
        logger.error("Attempted Invoice Creation for a Not approved order")
        raise ValidationError("Only approved orders are allowed")

    if Invoice.objects.filter(order=order).exists():
        logger.error("Multiple Invoices for one order attempted")
        raise ValidationError("An invoice already exists for this order")

    serializer = CreateInvoiceSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    with transaction.atomic():
        invoice = serializer.save(
            order=order,
            created_by=request.user,
            status=InvoiceStatus.SENT,
            sent_at=timezone.now(),
        )

        invoice_items = [
            InvoiceItem(
                invoice=invoice,
                order_item=item,
                item_name=item.item_name,
                quantity=item.quantity,
                unit_price=item.unit_price,
            )
            for item in order.items.all()
        ]

        InvoiceItem.objects.bulk_create(invoice_items)
        logger.info("Invoice Created for Order %s", id)
    create_notification(
        recipient=order.created_by,
        title="New Invoice Received",
        message=f"A new invoice has been created for your order '{order.id}'.",
        notification_type=NotificationType.INVOICE,
        link="/dashboard/client/",
    )
    logger.info("Invoice Creation Notification Created")
    return Response(InvoiceSerializer(invoice).data, status=status.HTTP_201_CREATED)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsSupplier])
def supplier_invoices(request):
    invoices = (
        Invoice.objects.select_related("order", "order__created_by")
        .prefetch_related("items")
        .filter(created_by=request.user)
    )
    serializer = InvoiceSerializer(invoices, many=True)
    logger.info("All Supplier: %s Invoices Fetched", request.user.email)
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsClient])
def client_invoices(request):
    invoices = (
        Invoice.objects.select_related("order", "order__created_by")
        .prefetch_related("items")
        .filter(order__created_by=request.user)
    )
    serializer = InvoiceSerializer(invoices, many=True)
    logger.info("All Client: %s Invoices Fetched", request.user.email)
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def single_invoice(request, id):
    invoice = get_object_or_404(
        Invoice.objects.select_related("order", "order__created_by")
        .prefetch_related("items")
        .filter(Q(created_by=request.user) | Q(order__created_by=request.user)),
        id=id,
    )
    serializer = InvoiceSerializer(invoice)
    logger.info("Invoice %s Fetched", id)
    return Response(serializer.data)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated, IsClient])
def paid_invoice(request, id):
    invoice = get_object_or_404(
        Invoice.objects.select_related("order", "order__created_by").prefetch_related(
            "items"
        ),
        id=id,
    )
    invoice.status = InvoiceStatus.PAID
    invoice.save(update_fields=["status"])
    serializer = InvoiceSerializer(invoice)
    logger.info("Invoice %s Payment Confirmed", id)
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsSupplier])
def paid_invoices(request):
    invoices = (
        Invoice.objects.select_related("order", "order__created_by")
        .prefetch_related("items")
        .filter(status=InvoiceStatus.PAID, created_by=request.user)
    )
    serializer = InvoiceSerializer(invoices, many=True)
    return Response(serializer.data)
