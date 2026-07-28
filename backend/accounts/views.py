from rest_framework import viewsets, generics, status, views
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.decorators import action
from rest_framework_simplejwt.views import TokenObtainPairView
from django.contrib.auth import get_user_model
from .serializers import (
    UserSerializer, UserCreateSerializer, RegisterSerializer,
    ChangePasswordSerializer, ProfileSerializer
)
from .permissions import IsSuperAdmin

User = get_user_model()

from .serializers import CustomTokenObtainPairSerializer
from django.contrib.auth.tokens import default_token_generator
from django.utils.http import urlsafe_base64_encode, urlsafe_base64_decode
from django.utils.encoding import force_bytes, force_str
class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (AllowAny,)
    serializer_class = RegisterSerializer

class ProfileView(generics.RetrieveUpdateAPIView):
    permission_classes = (IsAuthenticated,)
    serializer_class = ProfileSerializer

    def get_object(self):
        return self.request.user

class ChangePasswordView(generics.UpdateAPIView):
    permission_classes = (IsAuthenticated,)
    serializer_class = ChangePasswordSerializer

    def get_object(self):
        return self.request.user

    def update(self, request, *args, **kwargs):
        self.object = self.get_object()
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            if not self.object.check_password(serializer.data.get("old_password")):
                return Response({"old_password": ["Wrong password."]}, status=status.HTTP_400_BAD_REQUEST)
            self.object.set_password(serializer.data.get("new_password"))
            self.object.save()
            return Response({"status": "success", "message": "Password updated successfully"}, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class ForgotPasswordView(views.APIView):
    permission_classes = (AllowAny,)
    
    def post(self, request):
        email = request.data.get('email')
        if not email:
            return Response({'error': 'Email is required'}, status=status.HTTP_400_BAD_REQUEST)
            
        user = User.objects.filter(email=email).first()
        if user:
            token = default_token_generator.make_token(user)
            uid = urlsafe_base64_encode(force_bytes(user.pk))
            # In a real app, send an email. For now, we return it in response for testing
            reset_link = f"http://localhost:5173/reset-password?uid={uid}&token={token}"
            print(f"PASSWORD RESET LINK for {email}: {reset_link}")
            return Response({
                'status': 'success', 
                'message': 'If an account exists, a password reset link has been sent.',
                'dev_link': reset_link  # Added for ease of testing during development
            }, status=status.HTTP_200_OK)
            
        # Still return success to prevent email enumeration
        return Response({'status': 'success', 'message': 'If an account exists, a password reset link has been sent.'}, status=status.HTTP_200_OK)

class ResetPasswordView(views.APIView):
    permission_classes = (AllowAny,)
    
    def post(self, request):
        uidb64 = request.data.get('uid')
        token = request.data.get('token')
        new_password = request.data.get('password')
        
        if not all([uidb64, token, new_password]):
            return Response({'error': 'Missing required fields'}, status=status.HTTP_400_BAD_REQUEST)
            
        try:
            uid = force_str(urlsafe_base64_decode(uidb64))
            user = User.objects.get(pk=uid)
        except (TypeError, ValueError, OverflowError, User.DoesNotExist):
            user = None
            
        if user is not None and default_token_generator.check_token(user, token):
            user.set_password(new_password)
            user.save()
            return Response({'status': 'success', 'message': 'Password has been reset successfully'}, status=status.HTTP_200_OK)
            
        return Response({'error': 'Invalid or expired token'}, status=status.HTTP_400_BAD_REQUEST)

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            permission_classes = [IsAuthenticated]
        else:
            permission_classes = [IsAuthenticated, IsSuperAdmin]
        return [permission() for permission in permission_classes]
    
    def get_serializer_class(self):
        if self.action == 'create':
            return UserCreateSerializer
        return UserSerializer
        
    @action(detail=False, methods=['get'])
    def pending_approvals(self, request):
        if request.user.role != 'super_admin':
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)
            
        pending_users = User.objects.filter(
            company=request.user.company,
            is_approved=False
        )
        serializer = self.get_serializer(pending_users, many=True)
        return Response(serializer.data)
        
    @action(detail=True, methods=['post'])
    def approve(self, request, pk=None):
        if request.user.role != 'super_admin':
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)
            
        user_to_approve = self.get_object()
        if user_to_approve.company != request.user.company:
            return Response({'error': 'Cannot approve users outside your company'}, status=status.HTTP_403_FORBIDDEN)
            
        user_to_approve.is_approved = True
        user_to_approve.save()
        return Response({'status': 'User approved'})
        
    @action(detail=True, methods=['post'])
    def reject(self, request, pk=None):
        if request.user.role != 'super_admin':
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)
            
        user_to_reject = self.get_object()
        if user_to_reject.company != request.user.company:
            return Response({'error': 'Cannot reject users outside your company'}, status=status.HTTP_403_FORBIDDEN)
            
        user_to_reject.delete()
        return Response({'status': 'User rejected and deleted'})
