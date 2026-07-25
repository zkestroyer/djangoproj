from django.contrib import admin
from .models import Project, Milestone

@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('name', 'status', 'priority', 'company', 'team', 'start_date', 'end_date', 'is_deleted')
    list_filter = ('status', 'priority', 'is_deleted', 'created_at')
    search_fields = ('name', 'description')

@admin.register(Milestone)
class MilestoneAdmin(admin.ModelAdmin):
    list_display = ('title', 'project', 'status', 'due_date')
    list_filter = ('status', 'due_date')
    search_fields = ('title', 'description')
