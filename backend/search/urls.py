from django.urls import path
from .views import UniversalSearchView

urlpatterns = [
    path('search/', UniversalSearchView.as_view(), name='search'),
]
