from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('accounts.urls')),
    path('api/', include('companies.urls')),
    path('api/', include('projects.urls')),
    path('api/', include('teams.urls')),
    path('api/', include('tasks.urls')),
    path('api/', include('comments.urls')),
    path('api/', include('attachments.urls')),
    path('api/', include('notifications.urls')),
    path('api/', include('activities.urls')),
    path('api/', include('dashboard.urls')),
    path('api/', include('reports.urls')),
    path('api/', include('search.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
