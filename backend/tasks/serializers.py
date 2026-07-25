from rest_framework import serializers
from .models import Task, Subtask, Label
from accounts.serializers import UserMinimalSerializer

class LabelSerializer(serializers.ModelSerializer):
    class Meta:
        model = Label
        fields = ['id', 'name', 'color', 'project']

class SubtaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subtask
        fields = ['id', 'title', 'task', 'is_completed', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']

class TaskSerializer(serializers.ModelSerializer):
    assigned_to = UserMinimalSerializer(read_only=True)
    created_by = UserMinimalSerializer(read_only=True)
    labels = LabelSerializer(many=True, read_only=True)
    subtask_progress = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = Task
        fields = [
            'id', 'title', 'description', 'project', 'assigned_to', 'created_by',
            'priority', 'status', 'due_date', 'estimated_hours', 'actual_hours',
            'labels', 'order', 'created_at', 'updated_at', 'subtask_progress'
        ]
        read_only_fields = ['id', 'created_by', 'created_at', 'updated_at']

class TaskListSerializer(serializers.ModelSerializer):
    assigned_to = UserMinimalSerializer(read_only=True)
    labels = LabelSerializer(many=True, read_only=True)
    subtask_progress = serializers.IntegerField(read_only=True)

    class Meta:
        model = Task
        fields = ['id', 'title', 'status', 'priority', 'due_date', 'assigned_to', 'labels', 'subtask_progress', 'order']

class TaskCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = [
            'title', 'description', 'project', 'assigned_to',
            'priority', 'status', 'due_date', 'estimated_hours', 'labels', 'order'
        ]
