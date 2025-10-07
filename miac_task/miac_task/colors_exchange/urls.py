from django.urls import include, path
from rest_framework import routers
from .views import ColorViewSet, SellerViewSet

app_name = 'colors_exchange'

router = routers.DefaultRouter()
router.register('colors', ColorViewSet)
router.register('sellers', SellerViewSet)

urlpatterns = [
  path('', include(router.urls)),
]
