from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Task, Subtask, Label
from .serializers import TaskSerializer, TaskListSerializer, TaskCreateSerializer, SubtaskSerializer, LabelSerializer

class LabelViewSet(viewsets.ModelViewSet):
    queryset = Label.objects.all()
    serializer_class = LabelSerializer
    permission_classes = [IsAuthenticated]

class SubtaskViewSet(viewsets.ModelViewSet):
    queryset = Subtask.objects.all()
    serializer_class = SubtaskSerializer
    permission_classes = [IsAuthenticated]

class TaskViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'super_admin':
            return Task.objects.all()
        elif user.role == 'project_manager':
            return Task.objects.filter(project__company=user.company)
        elif user.role == 'team_lead':
            return Task.objects.filter(project__team__manager=user)
        elif user.role == 'developer':
            return Task.objects.filter(assigned_to=user)
        elif user.role == 'client':
            return Task.objects.filter(project__client=user)
        return Task.objects.none()

    def get_serializer_class(self):
        if self.action == 'list':
            return TaskListSerializer
        elif self.action in ['create', 'update', 'partial_update']:
            return TaskCreateSerializer
        return TaskSerializer

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)

    def perform_destroy(self, instance):
        instance.soft_delete()

    @action(detail=True, methods=['post'])
    def update_status(self, request, pk=None):
        task = self.get_object()
        new_status = request.data.get('status')
        if new_status in dict(Task.STATUS_CHOICES):
            task.status = new_status
            task.save()
            return Response({'status': 'task status updated'})
        return Response({'error': 'invalid status'}, status=status.HTTP_400_BAD_REQUEST)
