from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    ROLE_CHOICES = (
        ('consumer', 'Consumer'),
        ('seller', 'Seller'),
        ('admin', 'Admin'),
    )
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='consumer')
    
    phone = models.CharField(max_length=15, blank=True)
    address = models.TextField(blank=True)
    
    business_name = models.CharField(max_length=100, blank=True)
    business_address = models.TextField(blank=True)
    tax_id = models.CharField(max_length=20, blank=True)

    def __str__(self):
        return f"{self.username} ({self.role})"
