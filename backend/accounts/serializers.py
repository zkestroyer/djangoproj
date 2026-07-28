from rest_framework import serializers
from django.contrib.auth import get_user_model
from companies.serializers import CompanySerializer

User = get_user_model()

class UserMinimalSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'email', 'first_name', 'last_name', 'role', 'avatar']

class UserSerializer(serializers.ModelSerializer):
    company = CompanySerializer(read_only=True)
    company_id = serializers.IntegerField(write_only=True, required=False)

    class Meta:
        model = User
        fields = ['id', 'email', 'first_name', 'last_name', 'role', 'company', 'company_id', 'avatar', 'phone', 'bio', 'date_joined']
        read_only_fields = ['id', 'email', 'date_joined']

class UserCreateSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    company_id = serializers.IntegerField(write_only=True, required=False)

    class Meta:
        model = User
        fields = ['email', 'password', 'first_name', 'last_name', 'role', 'company_id']

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)

class RegisterSerializer(UserCreateSerializer):
    license_key = serializers.UUIDField(write_only=True, required=False)
    company_name = serializers.CharField(write_only=True, required=False)
    
    class Meta(UserCreateSerializer.Meta):
        fields = UserCreateSerializer.Meta.fields + ['license_key', 'company_name']

    def create(self, validated_data):
        from .models import LicenseKey
        from companies.models import Company
        
        license_key = validated_data.pop('license_key', None)
        company_name = validated_data.pop('company_name', None)
        
        # Determine approval status based on role
        role = validated_data.get('role', 'developer')
        is_admin = role == 'super_admin'
        
        if is_admin:
            if not license_key or not company_name:
                raise serializers.ValidationError({"error": "License key and company name are required for super admin."})
            
            try:
                license_obj = LicenseKey.objects.get(key=license_key, is_used=False)
            except LicenseKey.DoesNotExist:
                raise serializers.ValidationError({"error": "Invalid or already used license key."})
                
            # Create the company
            company = Company.objects.create(name=company_name)
            validated_data['company_id'] = company.id
            validated_data['is_approved'] = True
            
            user = User.objects.create_user(**validated_data)
            
            # Mark license as used
            license_obj.is_used = True
            license_obj.used_by = user
            license_obj.save()
            return user
        else:
            # Employee flow
            company_id = validated_data.get('company_id')
            if not company_id:
                raise serializers.ValidationError({"error": "Company selection is required for employees."})
                
            validated_data['is_approved'] = False
            return User.objects.create_user(**validated_data)

class ChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField(required=True)
    new_password = serializers.CharField(required=True)

class ProfileSerializer(UserSerializer):
    pass

from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        
        if not self.user.is_approved:
            from rest_framework.exceptions import AuthenticationFailed
            raise AuthenticationFailed('Your account is pending admin approval.')
            
        return data
