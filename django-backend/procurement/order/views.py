from django.db import transaction
from django.shortcuts import get_object_or_404
from notifications.models import NotificationType
from notifications.services import create_notification
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from procurement.permissions import IsClient, IsSupplier
from procurement.quotations.models import Quotation, QuotationStatus

from .models import Order, OrderItem, OrderStatus
from .serializers import OrderDetailSerializer, OrderSerializer


@api_view(["POST"])
@permission_classes([IsClient, IsAuthenticated])
def create_order(request, id):
    quotation = get_object_or_404(Quotation.objects.prefetch_related("items"), id=id)
    if quotation.status != QuotationStatus.ACCEPTED:
        raise ValidationError({"detail": "Only accepted quotations are allowed"})
    if Order.objects.filter(quotation=quotation).exists():
        raise ValidationError({"detail": "An order already exists for this quotation."})

    serializer = OrderSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    with transaction.atomic():
        order = serializer.save(
            created_by=request.user,
            delivery_status=OrderStatus.PENDING,
            quotation=quotation,
        )
        order_items = [
            OrderItem(
                order=order,
                quote_item=item,
                item_name=item.item_name,
                quantity=item.quantity,
                unit_price=item.unit_price,
            )
            for item in quotation.items.all()
        ]
        quotation.status = QuotationStatus.AWARDED
        quotation.save(update_fields=["status"])
        OrderItem.objects.bulk_create(order_items)
        create_notification(
            recipient=quotation.supplier,
            title="Order Created",
            message=f"An order has been created for your quotation on RFQ '{quotation.rfq.title}'.",
            notification_type=NotificationType.QUOTATION_AWARDED,
            link="/dashboard/supplier/",
        )
        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsClient])
def client_orders(request):
    orders = (
        Order.objects.filter(created_by=request.user)
        .select_related("quotation", "quotation__rfq", "quotation__supplier")
        .prefetch_related("items")
    )
    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsClient])
def approved_client_orders(request):
    orders = (
        Order.objects.filter(
            created_by=request.user, delivery_status=OrderStatus.APPROVED
        )
        .select_related("quotation", "quotation__rfq", "quotation__supplier")
        .prefetch_related("items")
    )
    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def single_client_order(request, id):
    order = get_object_or_404(
        Order.objects.filter(created_by=request.user)
        .select_related("quotation", "quotation__rfq", "quotation__supplier")
        .prefetch_related("items"),
        id=id,
    )
    serializer = OrderSerializer(order, many=False)
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def single_supplier_order(request, id):
    order = get_object_or_404(
        Order.objects.filter(quotation__supplier=request.user)
        .select_related("quotation", "created_by", "quotation__rfq")
        .prefetch_related("items"),
        id=id,
    )
    serializer = OrderDetailSerializer(order, many=False)
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsSupplier])
def supplier_orders(request):
    orders = (
        Order.objects.filter(quotation__supplier=request.user)
        .select_related("quotation", "quotation__rfq", "quotation__supplier")
        .prefetch_related("items")
    )
    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated, IsSupplier])
def approve_order(request, id):
    order = get_object_or_404(Order, id=id)
    if order.delivery_status == OrderStatus.APPROVED:
        return Response(
            {"error": "Order is already approved."},
            status=status.HTTP_400_BAD_REQUEST,
        )
    order.delivery_status = OrderStatus.APPROVED
    order.save(update_fields=["delivery_status"])
    serializer = OrderSerializer(order)
    create_notification(
        recipient=order.created_by,
        title="Order Approved",
        message=f"Your order for quotation '{order.quotation.index}' has been approved.",
        notification_type=NotificationType.ORDER_APPROVED,
        link="/dashboard/client/",
    )
    return Response(serializer.data)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated, IsSupplier])
def decline_order(request, id):
    order = get_object_or_404(Order, id=id)
    order.delivery_status = OrderStatus.DECLINED
    order.save(update_fields=["delivery_status"])
    serializer = OrderSerializer(order)
    create_notification(
        recipient=order.created_by,
        title="Order Declined",
        message=f"Your order for quotation '{order.quotation.index}' has been declined.",
        notification_type=NotificationType.ORDER_DECLINED,
        link="/dashboard/client/",
    )
    return Response(serializer.data)
