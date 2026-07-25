from rest_framework import serializers
from .models import Comment
from accounts.serializers import UserMinimalSerializer

class CommentSerializer(serializers.ModelSerializer):
    user = UserMinimalSerializer(read_only=True)
    
    class Meta:
        model = Comment
        fields = ['id', 'content', 'task', 'user', 'parent', 'created_at', 'updated_at']
        read_only_fields = ['id', 'user', 'created_at', 'updated_at']

class CommentCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Comment
        fields = ['content', 'task', 'parent']
