from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import ValidationError
from rest_framework import status
from rest_framework.response import Response
from django.utils import timezone
from procurement.permissions import IsSupplier, IsClient
from procurement.order.models import Order
from .models import Invoice, InvoiceStatus, InvoiceItem
from django.shortcuts import get_object_or_404
from .serializers import InvoiceSerializer, CreateInvoiceSerializer

@api_view(["POST"])
@permission_classes([IsAuthenticated, IsSupplier])
def create_invoice(request, id):
    order = get_object_or_404(Order, id=id)
    if order.delivery_status != "approved":
        raise ValidationError("Only approved Orders are allowed")
    if Invoice.objects.filter(order=order).exists():
        raise ValidationError("An Invoice already exists for this order")

    serializer = CreateInvoiceSerializer(data=request.data)
    if serializer.is_valid(raise_exception=True):
        invoice = serializer.save(
            order=order,
            created_by=request.user,
            status=InvoiceStatus.SENT,
            sent_at=timezone.now(),
            )
        for item in order.items.all():
            InvoiceItem.objects.create(
                invoice=invoice,
                order_item=item,
                item_name=item.item_name,
                quantity=item.quantity,
                unit_price=item.unit_price,

            )
        return Response(InvoiceSerializer(invoice).data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsSupplier])
def supplier_invoices(request):
    invoices = Invoice.objects.select_related("order").prefetch_related("items").filter(created_by=request.user)
    serializer = InvoiceSerializer(invoices, many=True)
    return Response(serializer.data)
@api_view(["GET"])
@permission_classes([IsAuthenticated, IsClient])
def client_invoices(request):
    invoices = Invoice.objects.select_related("order").prefetch_related("items").filter(order__created_by=request.user)
    serializer = InvoiceSerializer(invoices, many=True)
    return Response(serializer.data)

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def single_invoice(request, id):
    invoice = get_object_or_404(Invoice, id=id)
    serializer = InvoiceSerializer(invoice)
    return Response(serializer.data)

@api_view(["PATCH"])
@permission_classes([IsAuthenticated, IsClient])
def paid_invoice(request, id):
    invoice = get_object_or_404(Invoice, id=id)
    invoice.status = InvoiceStatus.PAID
    invoice.save(update_fields=["status"])
    serializer = InvoiceSerializer(invoice)
    return Response(serializer.data)

@api_view(["GET"])
@permission_classes([IsAuthenticated,IsSupplier])
def paid_invoices(request):
    invoices = Invoice.objects.filter(status=InvoiceStatus.PAID, created_by=request.user)
    serializer = InvoiceSerializer(invoices, many=True)
    return Response(serializer.data)
