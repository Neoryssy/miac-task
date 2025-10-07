from drf_yasg.views import get_schema_view
from drf_yasg import openapi
from rest_framework import permissions

schema_view = get_schema_view(
    openapi.Info(
        title="MIAC task API",
        default_version='v1',
        description="Документация для MIAC task API",
        contact=openapi.Contact(email="maschenko.dmitry@yandex.ru"),
    ),
    public=True,
    permission_classes=[permissions.AllowAny],
)