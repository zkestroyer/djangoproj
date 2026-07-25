from django.contrib import admin
from .models import Team, TeamMembership

@admin.register(Team)
class TeamAdmin(admin.ModelAdmin):
    list_display = ('name', 'company', 'manager', 'created_at', 'is_deleted')
    list_filter = ('company', 'is_deleted')
    search_fields = ('name', 'description')

@admin.register(TeamMembership)
class TeamMembershipAdmin(admin.ModelAdmin):
    list_display = ('team', 'user', 'joined_at')
    list_filter = ('joined_at',)
    search_fields = ('team__name', 'user__email')
