from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from projects.models import Project
from tasks.models import Task
from teams.models import Team
from activities.models import ActivityLog

class DashboardStatsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        stats = {
            'projects_count': Project.objects.count(),
            'tasks_count': Task.objects.count(),
            'teams_count': Team.objects.count(),
            'overdue_tasks': Task.objects.filter(status__in=['pending', 'in_progress'], due_date__lt=request.user.date_joined.date()).count(), # approximation for today
            'recent_activities': ActivityLog.objects.order_by('-created_at')[:5].values('action', 'description', 'created_at')
        }
        return Response(stats)
