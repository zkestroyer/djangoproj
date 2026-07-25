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
            
        projects = Project.objects.filter(name__icontains=query)
        tasks = Task.objects.filter(title__icontains=query)
        
        results = []
        for p in projects:
            results.append({'type': 'project', 'id': p.id, 'name': p.name})
        for t in tasks:
            results.append({'type': 'task', 'id': t.id, 'name': t.title})
            
        return Response({'results': results})
