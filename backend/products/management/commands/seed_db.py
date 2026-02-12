from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from products.models import Product

User = get_user_model()

class Command(BaseCommand):
    help = 'Seeds the database with initial data'

    def handle(self, *args, **options):
        self.stdout.write('Seeding data...')

        if not User.objects.filter(username='admin@example.com').exists():
            User.objects.create_superuser('admin@example.com', 'admin@example.com', 'admin123')
            self.stdout.write(self.style.SUCCESS('Created admin user (admin@example.com/admin123)'))

        if not User.objects.filter(username='seller@example.com').exists():
            seller = User.objects.create_user('seller@example.com', 'seller@example.com', 'seller123', role='seller')
            seller.business_name = "Tech Seller Inc."
            seller.save()
            self.stdout.write(self.style.SUCCESS('Created seller user (seller@example.com/seller123)'))
        else:
            seller = User.objects.get(username='seller@example.com')

        if not User.objects.filter(username='consumer@example.com').exists():
            User.objects.create_user('consumer@example.com', 'consumer@example.com', 'consumer123', role='consumer')
            self.stdout.write(self.style.SUCCESS('Created consumer user (consumer@example.com/consumer123)'))

        products_data = [
            {
                "name": "Wireless Headphones",
                "description": "Premium noise-cancelling wireless headphones with 30-hour battery life",
                "price": 299.99,
                "stock": 50,
                "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
            },
            {
                "name": "Smart Watch",
                "description": "Fitness tracking smartwatch with heart rate monitor and GPS",
                "price": 399.99,
                "stock": 30,
                "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
            },
            {
                "name": "Laptop Backpack",
                "description": "Durable water-resistant laptop backpack with USB charging port",
                "price": 79.99,
                "stock": 100,
                "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
            }
        ]

        for p_data in products_data:
            if not Product.objects.filter(name=p_data['name']).exists():
                Product.objects.create(seller=seller, **p_data)
                self.stdout.write(self.style.SUCCESS(f"Created product: {p_data['name']}"))

        self.stdout.write(self.style.SUCCESS('Database seeding completed successfully.'))
