from django.shortcuts import render, get_object_or_404
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from procurement.rfq.models import RFQ
from .models import QuotationAttachment, Quotation, QuotationStatus
from .serializers import QuotationSerializer, QuotationClientSerializer, QuotationSupplierSerializer
from procurement.permissions import IsClient, IsSupplier
from procurement.pagination import paginate_queryset


@api_view(["POST"])
@permission_classes([IsAuthenticated, IsSupplier])
def submit_quotation(request, id):
    rfq=get_object_or_404(RFQ, id=id)

    if rfq.status != "open":
        return Response(
            {"error": "RFQ not open"},
            status=status.HTTP_400_BAD_REQUEST
        )
    serializer = QuotationSerializer(data=request.data, context={"request": request})
    if serializer.is_valid():
        quotation=serializer.save(supplier=request.user, rfq=rfq, status="submitted")
        files = request.FILES.getlist("files")
        for file in files:
            QuotationAttachment.objects.create(
                file=file,
                quotation=quotation
            )
        return Response(QuotationSerializer(quotation).data,status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsClient])
def client_quotations(request):
    quotations = Quotation.objects.filter(
        rfq__client=request.user
    ).select_related("supplier","rfq")

    results = paginate_queryset( request=request,queryset=quotations, serializer_class=QuotationClientSerializer,context={"request": request}, page_size=3)
    results.data["open_count"] = quotations.count()
    return results

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def supplier_quotations(request):
    quotations = Quotation.objects.filter(
        supplier=request.user
    ).select_related("rfq").prefetch_related("items")
    accepted_quotations = Quotation.objects.filter(status=QuotationStatus.ACCEPTED).count()
    serializer = QuotationSupplierSerializer(quotations, many=True)

    return Response({
        "count": quotations.count(),
        "accepted_quotations_count": accepted_quotations,
        "results": serializer.data
    })

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def single_quotation(request,id):
    quotation = get_object_or_404(Quotation.objects.select_related("rfq__client", "supplier"), id=id)

    user = request.user
    is_supplier = quotation.supplier == user
    is_client = quotation.rfq.client == user

    if not (is_supplier or is_client):
        return Response(
            {"detail": "You do not have permission to view this quotation."},
            status=status.HTTP_403_FORBIDDEN
        )
    
    if is_supplier:
        serializer = QuotationSupplierSerializer(quotation)
    else:
        serializer = QuotationClientSerializer(quotation)

    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(["PATCH"])
@permission_classes([IsAuthenticated, IsClient])
def reject_quotation(request, id):
    quotation = get_object_or_404(Quotation, id=id)
    quotation.status = QuotationStatus.REJECTED
    quotation.save(update_fields=["status"])
    serializer = QuotationSerializer(quotation)
    return Response(serializer.data)

@api_view(["PATCH"])
@permission_classes([IsAuthenticated, IsClient])
def accept_quotation(request, id):
    quotation = get_object_or_404(Quotation, id=id)
    quotation.status = QuotationStatus.ACCEPTED
    quotation.save(update_fields=["status"])
    serializer = QuotationSerializer(quotation)
    return Response(serializer.data)