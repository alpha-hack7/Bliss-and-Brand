from django.urls import path
from . import views
from procurement.invoices.views import create_invoice

urlpatterns = [
    path("client/", views.client_orders, name="client-orders"),
    path("client/approved/", views.approved_client_orders, name="approved-client-orders"),
    path("client/<int:id>/", views.single_client_order, name="single-orders"),
    path("supplier/<int:id>/", views.single_supplier_order, name="single-orders"),
    path("supplier/<int:id>/approve/", views.approve_order, name="approve-orders"),
    path("supplier/<int:id>/reject/", views.decline_order, name="reject-orders"),
    path("supplier/", views.supplier_orders, name="supplier-orders"),
    path("<int:id>/invoice/", create_invoice, name="create-invoice"),
]