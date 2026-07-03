from django.contrib import admin

from .models import Notification, SystemNotification
from .services import broadcast_system_notification

# Register your models here.
admin.site.register(Notification)


@admin.register(SystemNotification)
class SystemNotificationAdmin(admin.ModelAdmin):
    def save_model(self, request, obj, form, change):
        super().save_model(request, obj, form, change)

        if not change:
            broadcast_system_notification(obj)
