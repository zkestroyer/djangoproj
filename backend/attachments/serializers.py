from rest_framework import serializers
from .models import Attachment
from accounts.serializers import UserMinimalSerializer

class AttachmentSerializer(serializers.ModelSerializer):
    uploaded_by = UserMinimalSerializer(read_only=True)
    
    class Meta:
        model = Attachment
        fields = ['id', 'file', 'filename', 'file_type', 'size', 'task', 'project', 'uploaded_by', 'created_at']
        read_only_fields = ['id', 'filename', 'file_type', 'size', 'uploaded_by', 'created_at']
