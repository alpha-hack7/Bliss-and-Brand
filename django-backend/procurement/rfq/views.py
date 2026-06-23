from django.shortcuts import get_object_or_404
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from .models import RFQ, RFQAttachment, RFQItem
from procurement.permissions import IsClient, IsSupplier
from .serializers import RFQSerializer
from procurement.pagination import paginate_queryset

@api_view(["POST"])
@permission_classes([IsAuthenticated, IsClient])
def create_rfq(request):
    serializer = RFQSerializer(data=request.data)
    items = request.data["items"]
    
    if serializer.is_valid():
        rfq = serializer.save(client=request.user)
        for item in items:
            RFQItem.objects.create(
             rfq=rfq,
             item_name=item["item_name"],
             quantity=item["quantity"],
             description=item["description"]  
            )
        return Response(
            RFQSerializer(rfq, context={"request": request}).data,
            status=status.HTTP_201_CREATED
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(["POST"])
@permission_classes([IsAuthenticated, IsClient])
def upload_rfq_attachments(request):
    rfq_id = request.data.get("rfq_id")

    if not rfq_id:
        return Response(
            {"error": "rfq_id is required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    rfq = get_object_or_404(RFQ, id=rfq_id, client=request.user)

    files = request.FILES.getlist("attachments")

    created_files = []

    for file in files:
        attachment = RFQAttachment.objects.create(
            rfq=rfq,
            file=file,
            filename=file.name
        )
        created_files.append({
            "id": attachment.id,
            "filename": attachment.filename,
            "url": attachment.file.url
        })

    return Response(
        {
            "rfq_id": rfq.id,
            "attachments": created_files
        },
        status=status.HTTP_201_CREATED
    )

@api_view(["GET"])
@permission_classes([IsAuthenticated, IsClient])
def drafts(request):
    rfqs = RFQ.objects.filter(status="draft")
    serializer = RFQSerializer(rfqs, many=True,context={"request": request})
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsClient])
def client_rfqs(request):
    rfqs = RFQ.objects.filter(client=request.user).exclude(status__in=["draft", "cancelled"])
    count = rfqs.filter(status="open").count()
    results = paginate_queryset( request=request,queryset=rfqs, serializer_class=RFQSerializer,context={"request": request}, page_size=3)
    results.data["open_count"] = count
    return results

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def single_rfq(request, id):
    base_query = RFQ.objects.filter(id=id)
    if request.user.role == "supplier":
        rfq = get_object_or_404(base_query)
    else:
        rfq = get_object_or_404(base_query, client=request.user)
    serializer = RFQSerializer(rfq, context={"request": request})
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(["PATCH"])
@permission_classes([IsAuthenticated, IsClient])
def close_rfq(request, id):
    rfq = get_object_or_404(RFQ, id=id)
    rfq.status = "closed"
    rfq.save(update_fields=["status"])
    serializer = RFQSerializer(rfq,context={"request":request})
    return Response(serializer.data)
@api_view(["PATCH"])
@permission_classes([IsAuthenticated, IsClient])
def cancel_rfq(request, id):
    rfq = get_object_or_404(RFQ, id=id)
    rfq.status = "cancelled"
    rfq.save(update_fields=["status"])
    serializer = RFQSerializer(rfq, context={"request":request})
    return Response(serializer.data)
@api_view(["PATCH"])
@permission_classes([IsAuthenticated, IsClient])
def open_rfq(request, id):
    rfq = get_object_or_404(RFQ, id=id)
    rfq.status = "open"
    rfq.save(update_fields=["status"])
    serializer = RFQSerializer(rfq, context={"request":request})
    return Response(serializer.data)

@api_view(["GET"])
@permission_classes([IsAuthenticated, IsSupplier])
def all_rfqs(request):
    rfqs = RFQ.objects.exclude(status="draft")
    count = rfqs.count()
    serializer = RFQSerializer(rfqs,context={"request": request}, many=True)
    return Response({"results":serializer.data, "count":count})