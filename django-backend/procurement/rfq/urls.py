from django.urls import path
from . import views
from procurement.quotations.views import submit_quotation

urlpatterns = [
    path("", views.create_rfq, name='rfqs'),
    path("drafts/", views.drafts, name="rfqs-drafts"),
    path("all/", views.all_rfqs, name='all-rfqs'),
    path("attachments/", views.upload_rfq_attachments, name="upload_rfq_attachments"),
    path("<int:id>/", views.single_rfq,name="single_rfq"),
    path("<int:id>/close/", views.close_rfq,name="close_single_rfq"),
    path("<int:id>/open/", views.open_rfq,name="open_single_rfq"),
    path("<int:id>/cancel/", views.cancel_rfq,name="cancel_single_rfq"),
    path("my/", views.client_rfqs, name="client_rfqs"),
    path("<int:id>/application/", submit_quotation,name="submit_quotation"),
]