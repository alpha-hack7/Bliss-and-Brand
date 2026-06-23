from django.urls import path
from . import views

urlpatterns = [
    path("supplier/", views.supplier_invoices, name="supplier-invoices"),
    path("client/", views.client_invoices, name="client-invoices"),
    path("<int:id>/",views.single_invoice,name="single-invoice"),
    path("<int:id>/paid/",views.paid_invoice,name="paid-invoice"),
    path("<int:id>/paid/all/",views.paid_invoices,name="paid-invoices"),
]