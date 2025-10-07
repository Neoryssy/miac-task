from drf_yasg.utils import swagger_auto_schema
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.request import Request
from rest_framework.response import Response

from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView, TokenBlacklistView
from rest_framework_simplejwt.exceptions import InvalidToken, TokenError

from mysite import settings
from .serializers import RegisterRequestSerializer, RegisterResponseSerializer


class LoginView(TokenObtainPairView):
  permission_classes = []

  def post(self, request: Request, *args, **kwargs) -> Response:
    request.data['username'] = request.data['email']
    response = super().post(request, *args, **kwargs)

    if response.status_code == 200:
      access_token = response.data.get('access')
      refresh_token = response.data.get('refresh')

      if access_token and refresh_token:
        response.data['accessToken'] = access_token

        response.set_cookie(
          'refreshToken',
          refresh_token,
          settings.REFRESH_TOKEN_LIFETIME,
          httponly=True,
          secure=False,
          samesite='Strict'
        )

        del response.data['access']
        del response.data['refresh']
      
    return response

class LogoutView(TokenBlacklistView):
  @swagger_auto_schema(
    responses={200: None}
  )
  def post(self, request: Request):
    raw_refresh_token = request.COOKIES.get('refreshToken')
    data = {'refresh': raw_refresh_token}

    serializer = self.get_serializer(data=data)
    try:
      serializer.is_valid(raise_exception=True)
    except TokenError as e:
      raise InvalidToken(e.args[0])
    
    response = Response(serializer.validated_data, status=status.HTTP_200_OK)

    response.delete_cookie('refreshToken')

    return response
  
class RegisterView(TokenObtainPairView):
  permission_classes = []

  @swagger_auto_schema(
    operation_description='Регистрация пользователя',
    request_body=RegisterRequestSerializer,
    responses={201: RegisterResponseSerializer}
  )
  def post(self, request: Request, *args, **kwargs):
    serializer = RegisterRequestSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    user = serializer.save()

    request.data['username'] = user.username

    response = super().post(request, *args, **kwargs)

    if response.status_code == 200:
      access_token = response.data.get('access')
      refresh_token = response.data.get('refresh')

      if access_token and refresh_token:
        response.data['accessToken'] = access_token

        response.set_cookie(
          'refreshToken',
          refresh_token,
          settings.REFRESH_TOKEN_LIFETIME,
          httponly=True,
          secure=False,
          samesite='Strict'
        )

        del response.data['access']
        del response.data['refresh']
      
    return response

class RefreshView(TokenRefreshView):
  def post(self, request: Request, *args, **kwargs) -> Response:
    raw_access_token = request.data.get('access')
    raw_refresh_token = request.COOKIES.get('refreshToken')
    data = {'access': raw_access_token, 'refresh': raw_refresh_token}

    serializer = self.get_serializer(data=data)
    try:
      serializer.is_valid(raise_exception=True)
    except TokenError as e:
      raise InvalidToken(e.args[0])
    
    response = Response(serializer.validated_data, status=status.HTTP_200_OK)

    access_token = response.data.get('access')
    refresh_token = response.data.get('refresh')

    if access_token and refresh_token:
      response.data['accessToken'] = access_token

      response.set_cookie(
        'refreshToken',
        refresh_token,
        settings.REFRESH_TOKEN_LIFETIME,
        httponly=True,
        secure=False,
        samesite='Strict'
      )

      del response.data['access']
      del response.data['refresh']
      
    return response
