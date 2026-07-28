from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Project, Milestone
from .serializers import ProjectSerializer, ProjectListSerializer, ProjectCreateSerializer, MilestoneSerializer
from accounts.permissions import IsProjectManager, IsDeveloper

class ProjectViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'super_admin':
            return Project.objects.all()
        elif user.role == 'project_manager':
            return Project.objects.filter(company=user.company)
        elif user.role == 'team_lead':
            # View projects assigned to their team or they manage
            return Project.objects.filter(team__manager=user)
        elif user.role == 'developer':
            # See projects where they have assigned tasks
            return Project.objects.filter(tasks__assigned_to=user).distinct()
        elif user.role == 'client':
            return Project.objects.filter(client=user)
        return Project.objects.none()

    def get_serializer_class(self):
        if self.action == 'list':
            return ProjectListSerializer
        elif self.action in ['create', 'update', 'partial_update']:
            return ProjectCreateSerializer
        return ProjectSerializer

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user, company=self.request.user.company)

    def perform_destroy(self, instance):
        instance.soft_delete()

    @action(detail=True, methods=['post'])
    def restore(self, request, pk=None):
        project = Project.all_objects.get(pk=pk)
        project.restore()
        return Response({'status': 'project restored'})
        
    @action(detail=True, methods=['post'])
    def archive(self, request, pk=None):
        project = self.get_object()
        project.soft_delete()
        return Response({'status': 'project archived'})

class MilestoneViewSet(viewsets.ModelViewSet):
    queryset = Milestone.objects.all()
    serializer_class = MilestoneSerializer
    permission_classes = [IsAuthenticated]
