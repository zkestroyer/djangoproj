from django.db import models
from django.conf import settings

class Notification(models.Model):
    """Represents an in-app notification for a user."""
    TYPE_CHOICES = [
        ('task_assigned', 'Task Assigned'),
        ('task_updated', 'Task Updated'),
        ('deadline_reminder', 'Deadline Reminder'),
        ('project_assigned', 'Project Assigned'),
        ('comment_added', 'Comment Added'),
        ('file_uploaded', 'File Uploaded'),
    ]
    
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='notifications'
    )
    message = models.TextField()
    notification_type = models.CharField(max_length=30, choices=TYPE_CHOICES)
    is_read = models.BooleanField(default=False)
    related_project = models.ForeignKey(
        'projects.Project', on_delete=models.CASCADE, null=True, blank=True
    )
    related_task = models.ForeignKey(
        'tasks.Task', on_delete=models.CASCADE, null=True, blank=True
    )
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"Notification for {self.user}: {self.message[:50]}"
