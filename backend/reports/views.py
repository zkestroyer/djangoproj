from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from projects.models import Project
from tasks.models import Task
from teams.models import Team

class ProjectReportView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        return Response({'report': 'Project Report Data (WIP)'})

class TaskReportView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        return Response({'report': 'Task Report Data (WIP)'})

class TeamPerformanceView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        return Response({'report': 'Team Performance Data (WIP)'})
