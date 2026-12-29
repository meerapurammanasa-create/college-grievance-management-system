from rest_framework.decorators import api_view,permission_classes
from rest_framework.response import Response
from rest_framework import status
from .serializers import ComplaintSerializer
from .models import Complaint
from rest_framework.permissions import IsAdminUser


@api_view(['GET'])
def test_api(request):
    return Response({"message":"API is working"})

@api_view(['POST'])
def create_complaint(request):
    serializer = ComplaintSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data,status = status.HTTP_201_CREATED)
    return Response(serializer.errors,status=400)
@api_view(['PATCH'])
@permission_classes([IsAdminUser])
def update_complaint_status(request,pk):
    
    try:
        Complaint = Complaint.objects.get(pk=pk)
    except Complaint.DoesNotExist:
        return Response({"error" : "Complaint not found"},
status = 404)
    Complaint.status = request.data.get('ststus',complaint.status)
    complaint.save()


    return Response({"message": "Status updated sucesfully"})

        

@api_view(['GET'])
def list_complaints(request):
    complaints = Complaint.objects.all().order_by('-created_at')
    serializer = ComplaintSerializer(complaints,many = True)
    return Response(serializer.data)
@api_view(['DELETE'])
@permission_classes([IsAdminUser])
def delete_complaint(request, pk):
    try:
        complaint = Complaint.objects.get(pk=pk)
    except Complaint.DoesNotExist:
        return Response(
            {"error": "Complaint not found"},
            status=404
        )

    complaint.delete()

    return Response(
        {"message": "Complaint deleted successfully"},
        status=200
    )