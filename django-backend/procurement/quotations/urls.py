from django.urls import path
from . import views
from procurement.order.views import create_order

urlpatterns = [
    path("supplier/my/", views.supplier_quotations, name="supplier_quotations"),
    path("client/my/", views.client_quotations, name="client_quotations"),
    path("my/<int:id>/", views.single_quotation, name="single_quotation"),
    path("my/<int:id>/reject/", views.reject_quotation, name="reject_quotation"),
    path("my/<int:id>/accept/", views.accept_quotation, name="accept_quotation"),
    path("my/<int:id>/order/", create_order, name="create-order"),
]