from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter


from exams.views import (
    RegisterView,
    login_view,
    forgot_password,
    ExamPaperViewSet,
    ExamSessionViewSet,
    ResponseViewSet,
    ExamHistoryViewSet,
)

router = DefaultRouter()
router.register(r'exams', ExamPaperViewSet, basename='exam')
router.register(r'sessions', ExamSessionViewSet, basename='session')
router.register(r'responses', ResponseViewSet, basename='response')
router.register(r'history', ExamHistoryViewSet, basename='history')

urlpatterns = [
    path("admin/", admin.site.urls),

    # Auth endpoints
    path("api/register/", RegisterView.as_view(), name="register"),
    path("api/login/", login_view, name="login"),
    path("api/forgot-password/", forgot_password, name="forgot-password"),

    # API viewsets
    path("api/", include(router.urls)),

    path("api/", include("accounts.urls")),
    path("api/", include("exams.urls")),
]
