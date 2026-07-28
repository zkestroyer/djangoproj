from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import Company
from .serializers import CompanySerializer, CompanyListSerializer
from accounts.permissions import IsSuperAdmin

class CompanyViewSet(viewsets.ModelViewSet):
    queryset = Company.objects.all()
    def get_permissions(self):
        from rest_framework.permissions import AllowAny, IsAuthenticated
        if self.action == 'list':
            return [AllowAny()]
        return [IsAuthenticated()]

    def get_serializer_class(self):
        if self.action == 'list':
            return CompanyListSerializer
        return CompanySerializer

    def perform_destroy(self, instance):
        instance.soft_delete()
