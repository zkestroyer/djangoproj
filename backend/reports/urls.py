from django.urls import path
from .views import ProjectReportView, TaskReportView, TeamPerformanceView

urlpatterns = [
    path('reports/projects/', ProjectReportView.as_view(), name='project_report'),
    path('reports/tasks/', TaskReportView.as_view(), name='task_report'),
    path('reports/teams/', TeamPerformanceView.as_view(), name='team_report'),
]
