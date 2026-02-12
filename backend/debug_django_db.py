import os
import django
from django.db import connection
import sys

sys.path.append(os.getcwd())

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "backend_project.settings")
django.setup()

print("Attempting to connect...")
try:
    with connection.cursor() as cursor:
        cursor.execute("SELECT 1")
        print("SUCCESS: Connected to Django DB!")
except Exception as e:
    print(f"FAILURE: {e}")
    import traceback
    traceback.print_exc()
