from rest_framework import generics, permissions
from .serializers import RegisterSerializer

from django.http import JsonResponse


def health(request):
    return JsonResponse({"status": "ok"})

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]