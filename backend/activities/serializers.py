from rest_framework import serializers
from .models import ActivityLog
from accounts.serializers import UserMinimalSerializer

class ActivityLogSerializer(serializers.ModelSerializer):
    user = UserMinimalSerializer(read_only=True)

    class Meta:
        model = ActivityLog
        fields = ['id', 'user', 'action', 'description', 'project', 'task', 'ip_address', 'created_at']
        read_only_fields = ['id', 'user', 'action', 'description', 'project', 'task', 'ip_address', 'created_at']
