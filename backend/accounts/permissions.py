from rest_framework.permissions import BasePermission

class IsSuperAdmin(BasePermission):
    """Allows access only to super admin users."""
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'super_admin'

class IsProjectManager(BasePermission):
    """Allows access to project managers and above."""
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role in ['super_admin', 'project_manager']

class IsTeamLead(BasePermission):
    """Allows access to team leads and above."""
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role in ['super_admin', 'project_manager', 'team_lead']

class IsDeveloper(BasePermission):
    """Allows access to developers and above."""
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role in [
            'super_admin', 'project_manager', 'team_lead', 'developer'
        ]

class IsClient(BasePermission):
    """Allows access only to client users."""
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'client'

class IsOwnerOrReadOnly(BasePermission):
    """Object-level permission: only the owner can edit."""
    def has_object_permission(self, request, view, obj):
        if request.method in ('GET', 'HEAD', 'OPTIONS'):
            return True
        # Check various ownership fields
        if hasattr(obj, 'user'):
            return obj.user == request.user
        if hasattr(obj, 'created_by'):
            return obj.created_by == request.user
        if hasattr(obj, 'uploaded_by'):
            return obj.uploaded_by == request.user
        return False
