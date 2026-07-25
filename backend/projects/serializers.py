from rest_framework import serializers
from .models import Project, Milestone
from accounts.serializers import UserMinimalSerializer
from companies.serializers import CompanySerializer
from teams.serializers import TeamSerializer

class MilestoneSerializer(serializers.ModelSerializer):
    class Meta:
        model = Milestone
        fields = ['id', 'title', 'description', 'project', 'due_date', 'status', 'created_at']
        read_only_fields = ['id', 'created_at']

class ProjectSerializer(serializers.ModelSerializer):
    progress = serializers.IntegerField(read_only=True)
    client = UserMinimalSerializer(read_only=True)
    created_by = UserMinimalSerializer(read_only=True)
    team = TeamSerializer(read_only=True)
    
    class Meta:
        model = Project
        fields = [
            'id', 'name', 'description', 'company', 'team', 'start_date', 'end_date', 
            'budget', 'status', 'priority', 'client', 'created_by', 'created_at', 'updated_at', 'progress'
        ]
        read_only_fields = ['id', 'created_by', 'created_at', 'updated_at']

class ProjectListSerializer(serializers.ModelSerializer):
    progress = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = Project
        fields = ['id', 'name', 'status', 'priority', 'start_date', 'end_date', 'progress']

class ProjectCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = [
            'name', 'description', 'company', 'team', 'start_date', 'end_date', 
            'budget', 'status', 'priority', 'client'
        ]
