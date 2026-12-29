from django.db import models
class Complaint(models.Model):
    student_name = models.CharField(max_length=100)
    roll_number = models.CharField(max_length=20)
    complaint_title = models.CharField(max_length=200)
    complaint_description = models.TextField()
    complaint_category = models.CharField(max_length=50)
    status = models.CharField(max_length=20,default='Pending')
    created_at = models.DateTimeField(auto_now_add=True)

# Create your models here.
