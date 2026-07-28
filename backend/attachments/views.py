from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from rest_framework.parsers import MultiPartParser, FormParser
from .models import Attachment
from .serializers import AttachmentSerializer

class AttachmentViewSet(viewsets.ModelViewSet):
    serializer_class = AttachmentSerializer
    permission_classes = [IsAuthenticated]
    parser_classes = (MultiPartParser, FormParser)

    def get_queryset(self):
        user = self.request.user
        if user.role == 'super_admin':
            return Attachment.objects.all()
        elif user.role == 'project_manager':
            return Attachment.objects.filter(uploaded_by__company=user.company)
        elif user.role == 'team_lead':
            return Attachment.objects.filter(project__team__manager=user)
        elif user.role == 'developer':
            return Attachment.objects.filter(project__tasks__assigned_to=user).distinct()
        elif user.role == 'client':
            return Attachment.objects.filter(project__client=user)
        return Attachment.objects.none()

    def perform_create(self, serializer):
        serializer.save(uploaded_by=self.request.user)
