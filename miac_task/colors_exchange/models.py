from django.db import models
from django.db.models.functions import Now

class Seller(models.Model):
  name = models.CharField(unique=True)
  created_at = models.DateTimeField(auto_now_add=True)
  updated_at = models.DateTimeField(auto_now=True)

  class Meta:
    ordering = ['-name']

  def __str__(self) -> str:
    return self.name
  
class Color(models.Model):
  name = models.CharField(unique=True)
  cost = models.FloatField()
  seller = models.ForeignKey(Seller, on_delete=models.CASCADE, related_name='seller_colors')
  created_at = models.DateTimeField(auto_now_add=True)
  updated_at = models.DateTimeField(auto_now=True)

  class Meta:
    ordering = ['-name']

  def __str__(self) -> str:
    return self.name
