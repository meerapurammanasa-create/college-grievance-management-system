from django.urls import path
from .views import test_api, create_complaint, list_complaints, update_complaint_status, delete_complaint

urlpatterns =[
    path('test/',test_api, name='test_api'),
    path('complaints/', create_complaint,
name = 'create_complaint'),
    path('complaints/list/',list_complaints,
name = 'list_complaints'),
    path(
        'complaints/<int:pk>/status/',
        update_complaint_status,
        name = "update_complaint_status"
    ),
path(
    'complaints/<int:pk>/delete/',
    delete_complaint,
    name='delete_complaint'
),
]