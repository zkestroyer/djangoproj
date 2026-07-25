from django.contrib import admin
from .models import Attachment

@admin.register(Attachment)
class AttachmentAdmin(admin.ModelAdmin):
    list_display = ('filename', 'file_type', 'size', 'task', 'project', 'uploaded_by', 'created_at')
    list_filter = ('file_type', 'created_at')
    search_fields = ('filename',)
