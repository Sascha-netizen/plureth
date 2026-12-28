from django.http import JsonResponse
from django.contrib.auth import login, logout
from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework import status
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_protect, ensure_csrf_cookie
from .serializers import RegisterSerializer, LoginSerializer, FrameworkSerializer


def health(request):
    return JsonResponse({"status": "ok"})

@method_decorator(csrf_protect, name='dispatch')
class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]


@method_decorator(csrf_protect, name='dispatch')
class LoginView(generics.GenericAPIView):
    serializer_class = LoginSerializer
    permission_classes = [permissions.AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        login(request, user=user)
        respond = {
            "email": user.email,
            "message": "Login successful"
        }
        return Response(respond)


class LogoutView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        logout(request)
        return Response(status=status.HTTP_204_NO_CONTENT)


class MeView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = FrameworkSerializer

    def get(self, request, *args, **kwargs):
        user = request.user
        respond = {
            "email": user.email,
            "message": "User details retrieved successfully",
            "chosen_framework": user.chosen_framework
        }
        
        return Response(respond)

    def patch(self, request, *args, **kwargs):
        user = request.user
        serializer = self.get_serializer(user, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        respond = {
            "email": user.email,
            "chosen_framework": user.chosen_framework
        }

        return Response(respond)



@method_decorator(ensure_csrf_cookie, name='dispatch')
class CsrfView(generics.GenericAPIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request, *args, **kwargs):
        return Response(status=status.HTTP_204_NO_CONTENT)


