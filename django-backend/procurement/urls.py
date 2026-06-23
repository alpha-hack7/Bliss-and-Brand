from django.urls import path, include

urlpatterns = [
    path("rfq/", include("procurement.rfq.urls")),
    path("quotations/", include("procurement.quotations.urls")),
    path("order/", include("procurement.order.urls")),
    path("invoice/", include("procurement.invoices.urls")),
]