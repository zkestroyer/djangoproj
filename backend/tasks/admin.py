from django.contrib import admin
from .models import Task, Subtask, Label

@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ('title', 'status', 'priority', 'project', 'assigned_to', 'due_date', 'is_deleted')
    list_filter = ('status', 'priority', 'is_deleted', 'due_date')
    search_fields = ('title', 'description')

@admin.register(Subtask)
class SubtaskAdmin(admin.ModelAdmin):
    list_display = ('title', 'task', 'is_completed')
    list_filter = ('is_completed',)
    search_fields = ('title',)

@admin.register(Label)
class LabelAdmin(admin.ModelAdmin):
    list_display = ('name', 'color', 'project')
    list_filter = ('project',)
    search_fields = ('name',)
