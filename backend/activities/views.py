from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import ActivityLog
from .serializers import ActivityLogSerializer

class ActivityLogViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = ActivityLogSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'super_admin':
            return ActivityLog.objects.all()
        elif user.role == 'project_manager':
            return ActivityLog.objects.filter(user__company=user.company)
        elif user.role == 'team_lead':
            return ActivityLog.objects.filter(project__team__manager=user)
        elif user.role == 'developer':
            # For activities, developers can see activities in projects they're assigned tasks
            return ActivityLog.objects.filter(project__tasks__assigned_to=user).distinct()
        elif user.role == 'client':
            return ActivityLog.objects.filter(project__client=user)
        return ActivityLog.objects.none()
