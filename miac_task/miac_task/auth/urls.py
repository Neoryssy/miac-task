from django.urls import path
from .views import LoginView, LogoutView, RefreshView, RegisterView

app_name = 'auth'

urlpatterns = [
  path('login', LoginView.as_view(), name='token_obtain_pair'),
  path('logout', LogoutView.as_view()),
  path('register', RegisterView.as_view()),
  path('refresh', RefreshView.as_view(), name='token_refresh')
]
