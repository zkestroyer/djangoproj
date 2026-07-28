from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.utils import timezone
from django.db.models import Count
from datetime import timedelta
from projects.models import Project
from tasks.models import Task
from teams.models import Team
from activities.models import ActivityLog

class DashboardStatsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        
        # Base querysets scoping by company if available, else by created_by
        if user.company:
            projects_qs = Project.objects.filter(company=user.company, is_deleted=False)
            tasks_qs = Task.objects.filter(project__company=user.company, is_deleted=False)
            teams_qs = Team.objects.filter(company=user.company)
            activities_qs = ActivityLog.objects.filter(user__company=user.company)
        else:
            projects_qs = Project.objects.filter(created_by=user, is_deleted=False)
            tasks_qs = Task.objects.filter(project__created_by=user, is_deleted=False)
            teams_qs = Team.objects.none()
            activities_qs = ActivityLog.objects.filter(user=user)

        # Apply RBAC scoping
        if user.role == 'super_admin':
            projects_qs = Project.objects.filter(is_deleted=False)
            tasks_qs = Task.objects.filter(is_deleted=False)
            teams_qs = Team.objects.all()
            activities_qs = ActivityLog.objects.all()
        elif user.role == 'team_lead':
            projects_qs = projects_qs.filter(team__manager=user)
            tasks_qs = tasks_qs.filter(project__team__manager=user)
        elif user.role == 'developer':
            projects_qs = projects_qs.filter(tasks__assigned_to=user).distinct()
            tasks_qs = tasks_qs.filter(assigned_to=user)
        elif user.role == 'client':
            projects_qs = projects_qs.filter(client=user)
            tasks_qs = tasks_qs.filter(project__client=user)

        today = timezone.now().date()
        
        days_param = request.query_params.get('days')
        if days_param and days_param.isdigit():
            days = int(days_param)
            cutoff_date = today - timedelta(days=days)
            projects_qs = projects_qs.filter(created_at__date__gte=cutoff_date)
            tasks_qs = tasks_qs.filter(created_at__date__gte=cutoff_date)
            teams_qs = teams_qs.filter(created_at__date__gte=cutoff_date)
            activities_qs = activities_qs.filter(created_at__date__gte=cutoff_date)
        # 1. Base Stats
        projects_count = projects_qs.count()
        tasks_count = tasks_qs.count()
        teams_count = teams_qs.count()
        overdue_tasks = tasks_qs.filter(
            status__in=['pending', 'in_progress'], 
            due_date__lt=today
        ).count()
        
        recent_activities = list(activities_qs.order_by('-created_at')[:5].values(
            'action', 'description', 'created_at'
        ))

        # 2. Task Chart Data (Group by status)
        status_counts = tasks_qs.values('status').annotate(count=Count('id'))
        # Map DB statuses to UI labels
        status_map = {
            'pending': 'Pending',
            'in_progress': 'In Progress',
            'testing': 'Testing',
            'completed': 'Completed',
            'cancelled': 'Cancelled'
        }
        # Initialize default chart data to ensure colors don't break if empty
        task_chart_data = {s: 0 for s in status_map.values()}
        for item in status_counts:
            label = status_map.get(item['status'], item['status'].title())
            task_chart_data[label] = item['count']
        
        # Format for Recharts: [{name: 'Pending', value: 5}, ...]
        task_chart_list = [{'name': k, 'value': v} for k, v in task_chart_data.items() if v > 0]
        # If totally empty, provide a dummy to render something gracefully
        if not task_chart_list:
             task_chart_list = [{'name': 'No Tasks', 'value': 1}]

        # 3. Project Chart Data (Projects created in last 7 days)
        project_chart_data = []
        for i in range(6, -1, -1):
            date_obj = today - timedelta(days=i)
            count = projects_qs.filter(created_at__date=date_obj).count()
            project_chart_data.append({
                'name': date_obj.strftime('%b %d'),
                'count': count
            })

        # 4. Upcoming Deadlines (Next 5 items due soon, both tasks and projects)
        upcoming_tasks_qs = tasks_qs.filter(
            status__in=['pending', 'in_progress'],
            due_date__gte=today
        ).order_by('due_date')[:5]
        
        upcoming_projects_qs = projects_qs.filter(
            status__in=['planning', 'active'],
            end_date__gte=today
        ).order_by('end_date')[:5]

        raw_deadlines = []
        for t in upcoming_tasks_qs:
            raw_deadlines.append({
                'id': f"task-{t.id}",
                'title': t.title,
                'project_name': t.project.name if t.project else 'N/A',
                'raw_date': t.due_date,
                'status': t.status,
                'type': 'Task'
            })
            
        for p in upcoming_projects_qs:
            raw_deadlines.append({
                'id': f"project-{p.id}",
                'title': p.name,
                'project_name': 'Project',
                'raw_date': p.end_date,
                'status': p.status,
                'type': 'Project'
            })
            
        # Sort combined list by raw date
        raw_deadlines.sort(key=lambda x: x['raw_date'])
        raw_deadlines = raw_deadlines[:5]

        upcoming_deadlines = []
        for item in raw_deadlines:
            item['due_date'] = item['raw_date'].strftime('%b %d, %Y')
            del item['raw_date']
            upcoming_deadlines.append(item)

        stats = {
            'projects_count': projects_count,
            'tasks_count': tasks_count,
            'teams_count': teams_count,
            'overdue_tasks': overdue_tasks,
            'recent_activities': recent_activities,
            'task_chart_data': task_chart_list,
            'project_chart_data': project_chart_data,
            'upcoming_deadlines': upcoming_deadlines,
            'top_projects': [
                {
                    'name': p.name,
                    'percent': p.progress,
                    'icon': 'globe',
                    'color': 'var(--primary)',
                    'bg': 'rgba(79, 124, 255, 0.1)'
                }
                for p in projects_qs.order_by('-created_at')[:4]
            ]
        }
        
        return Response(stats)
