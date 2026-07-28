from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from projects.models import Project
from tasks.models import Task
from django.db.models import Q

class UniversalSearchView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        query = request.query_params.get('q', '')
        if not query:
            return Response({'results': []})
        user = request.user
        
        # Base querysets
        if user.company:
            projects_qs = Project.objects.filter(company=user.company, is_deleted=False)
            tasks_qs = Task.objects.filter(project__company=user.company, is_deleted=False)
        else:
            projects_qs = Project.objects.filter(created_by=user, is_deleted=False)
            tasks_qs = Task.objects.filter(project__created_by=user, is_deleted=False)

        # RBAC
        if user.role == 'super_admin':
            projects_qs = Project.objects.filter(is_deleted=False)
            tasks_qs = Task.objects.filter(is_deleted=False)
        elif user.role == 'team_lead':
            projects_qs = projects_qs.filter(team__manager=user)
            tasks_qs = tasks_qs.filter(project__team__manager=user)
        elif user.role == 'developer':
            projects_qs = projects_qs.filter(tasks__assigned_to=user).distinct()
            tasks_qs = tasks_qs.filter(assigned_to=user)
        elif user.role == 'client':
            projects_qs = projects_qs.filter(client=user)
            tasks_qs = tasks_qs.filter(project__client=user)
            
        projects = projects_qs.filter(name__icontains=query)[:10]
        tasks = tasks_qs.filter(title__icontains=query)[:10]
        
        results = []
        for p in projects:
            results.append({'type': 'project', 'id': p.id, 'name': p.name})
        for t in tasks:
            results.append({'type': 'task', 'id': t.id, 'name': t.title})
            
        return Response({'results': results})
