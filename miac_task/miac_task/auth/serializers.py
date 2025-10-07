from django.contrib.auth.models import AbstractUser
from rest_framework import serializers
from django.contrib.auth import get_user_model

User = get_user_model()

class RegisterRequestSerializer(serializers.Serializer):
  email = serializers.EmailField()
  password = serializers.CharField(min_length=6)

  def validate_email(self, value: str):
    if User.objects.filter(email=value).exists():
      raise serializers.ValidationError("USER_WITH_THIS_EMAIL_ALREADY_EXISTS")
    return value
  
  def create(self, validated_data: dict):
    user = User.objects.create_user(username=validated_data['email'], email=validated_data['email'], password=validated_data['password'])
    return user
  
class RegisterResponseSerializer(serializers.Serializer):
  accessToken = serializers.CharField()

class LoginRequestSerializer(serializers.Serializer):
  email = serializers.EmailField()
  password = serializers.CharField()

class LoginResponseSerializer(serializers.Serializer):
  accessToken = serializers.CharField()

class RefreshResponseSerializer(serializers.Serializer):
  accessToken = serializers.CharField()