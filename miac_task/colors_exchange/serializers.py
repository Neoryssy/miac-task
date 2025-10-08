from rest_framework import serializers
from .models import Color, Seller

class ColorSerializer(serializers.ModelSerializer):
  class Meta:
    model = Color
    fields = '__all__'

class SellerSerializer(serializers.ModelSerializer):
  class Meta:
    model = Seller
    fields = '__all__'