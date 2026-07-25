from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from django.contrib.auth import get_user_model
from projects.models import Project
from tasks.models import Task
from comments.models import Comment
from attachments.models import Attachment
from .models import ActivityLog

User = get_user_model()

@receiver(post_save, sender=Task)
def log_task_save(sender, instance, created, **kwargs):
    if created:
        action = "Task Created"
        desc = f"Task '{instance.title}' was created."
    else:
        action = "Task Updated"
        desc = f"Task '{instance.title}' was updated."
        
    user = instance.created_by if hasattr(instance, 'created_by') else None
    if user:
        ActivityLog.objects.create(
            user=user,
            action=action,
            description=desc,
            project=instance.project,
            task=instance
        )

@receiver(post_delete, sender=Task)
def log_task_delete(sender, instance, **kwargs):
    user = instance.created_by if hasattr(instance, 'created_by') else None
    if user:
        ActivityLog.objects.create(
            user=user,
            action="Task Deleted",
            description=f"Task '{instance.title}' was deleted.",
            project=instance.project
        )

@receiver(post_save, sender=Project)
def log_project_save(sender, instance, created, **kwargs):
    if created:
        action = "Project Created"
        desc = f"Project '{instance.name}' was created."
    else:
        action = "Project Updated"
        desc = f"Project '{instance.name}' was updated."
        
    user = instance.created_by if hasattr(instance, 'created_by') else None
    if user:
        ActivityLog.objects.create(
            user=user,
            action=action,
            description=desc,
            project=instance
        )

@receiver(post_save, sender=Comment)
def log_comment_save(sender, instance, created, **kwargs):
    if created:
        ActivityLog.objects.create(
            user=instance.user,
            action="Comment Added",
            description=f"Comment added to task '{instance.task.title}'.",
            project=instance.task.project,
            task=instance.task
        )

@receiver(post_save, sender=Attachment)
def log_attachment_save(sender, instance, created, **kwargs):
    if created:
        ActivityLog.objects.create(
            user=instance.uploaded_by,
            action="File Uploaded",
            description=f"File '{instance.filename}' was uploaded.",
            project=instance.project,
            task=instance.task
        )
