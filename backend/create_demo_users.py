import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'spm_project.settings')
django.setup()

from django.contrib.auth import get_user_model
from companies.models import Company

User = get_user_model()

def create_demo_data():
    company, created = Company.objects.get_or_create(name='novatech')
    
    admin, admin_created = User.objects.get_or_create(email='admin@novatech.com')
    admin.set_password('password123')
    admin.role = 'super_admin'
    admin.company = company
    admin.is_approved = True
    admin.first_name = 'Admin'
    admin.last_name = 'NovaTech'
    admin.save()
    
    employee, emp_created = User.objects.get_or_create(email='employee@novatech.com')
    employee.set_password('password123')
    employee.set_password('password123')
    employee.role = 'developer'
    employee.company = company
    employee.is_approved = True
    employee.first_name = 'Employee'
    employee.last_name = 'NovaTech'
    employee.save()
    
    print("Demo users created successfully!")
    print(f"Admin: admin@novatech.com / password123")
    print(f"Employee: employee@novatech.com / password123")

if __name__ == '__main__':
    create_demo_data()
