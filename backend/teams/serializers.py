from rest_framework import serializers
from .models import Team, TeamMembership
from accounts.serializers import UserMinimalSerializer

class TeamSerializer(serializers.ModelSerializer):
    member_count = serializers.IntegerField(read_only=True)
    manager = UserMinimalSerializer(read_only=True)
    manager_id = serializers.IntegerField(write_only=True, required=False)

    class Meta:
        model = Team
        fields = ['id', 'name', 'description', 'company', 'manager', 'manager_id', 'member_count', 'created_at']
        read_only_fields = ['id', 'created_at']

class TeamMembershipSerializer(serializers.ModelSerializer):
    user = UserMinimalSerializer(read_only=True)
    user_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = TeamMembership
        fields = ['id', 'team', 'user', 'user_id', 'joined_at']
        read_only_fields = ['id', 'joined_at']
