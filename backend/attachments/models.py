from django.db import models
from django.conf import settings
from django.core.exceptions import ValidationError

def validate_file_size(value):
    """Validate that file size does not exceed 100MB."""
    max_size = 100 * 1024 * 1024  # 100MB
    if value.size > max_size:
        raise ValidationError(f'File size cannot exceed 100MB. Current size: {value.size / (1024*1024):.1f}MB')

class Attachment(models.Model):
    """Represents a file attachment on a task or project."""
    file = models.FileField(upload_to='attachments/%Y/%m/', validators=[validate_file_size])
    filename = models.CharField(max_length=255)
    file_type = models.CharField(max_length=50, blank=True)
    size = models.PositiveIntegerField(help_text='File size in bytes')
    task = models.ForeignKey(
        'tasks.Task', on_delete=models.CASCADE, null=True, blank=True, related_name='attachments'
    )
    project = models.ForeignKey(
        'projects.Project', on_delete=models.CASCADE, null=True, blank=True, related_name='attachments'
    )
    uploaded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='attachments'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return self.filename
    
    def save(self, *args, **kwargs):
        """Auto-populate filename, file_type, and size from the file."""
        if self.file:
            if not self.filename:
                self.filename = self.file.name
            if not self.file_type:
                self.file_type = self.file.name.split('.')[-1] if '.' in self.file.name else 'unknown'
            if not self.size:
                self.size = self.file.size
        super().save(*args, **kwargs)
