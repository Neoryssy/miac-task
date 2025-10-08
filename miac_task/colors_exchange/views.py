from rest_framework import viewsets
from .models import Color, Seller
from .serializers import ColorSerializer, SellerSerializer

class ColorViewSet(viewsets.ModelViewSet):
  queryset = Color.objects.all()
  serializer_class = ColorSerializer

class SellerViewSet(viewsets.ModelViewSet):
  queryset = Seller.objects.all()
  serializer_class = SellerSerializer

  class Meta:
    
    