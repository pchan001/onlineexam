"""
    Team: SWE4724 Capstone Project - Fall 2025
    Owner: Preethi Chandrashekar
    Client/Mentor: Prof. Yan Huang
    Description: The URL file contains the URL pattern the React front will be using to call the Django middleware API's
"""
# backend/urls.py (or backend/backend/urls.py depending on your structure)
from django.contrib import admin
from django.urls import path
from accounts.views import LoginView, RegisterView
from exams.views import ExamDetailWithQuestionsView

urlpatterns = [
    path("admin/", admin.site.urls),

    # ==== AUTH ENDPOINTS ====
    path("api/login/", LoginView.as_view(), name="api-login"),
    path("api/register/", RegisterView.as_view(), name="api-register"),

    # ==== EXAM ENDPOINT (READ QUESTIONS + CHOICES) ====
    path(
        "api/exams/<int:examid>/detail_with_questions/",
        ExamDetailWithQuestionsView.as_view(),
        name="exam-detail-with-questions",
    ),
]
