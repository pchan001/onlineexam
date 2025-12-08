"""
    Team: SWE4724 Capstone Project - Fall 2025
    Owner: Preethi Chandrashekar
    Client/Mentor: Prof. Yan Huang
    Description: The URL file contains the URL pattern the React front will be using to call the Django middleware API's
"""
from django.urls import path
from .views import ExamDetailWithQuestionsView

urlpatterns = [
    path(
        "exams/<int:examid>/detail_with_questions/",
        ExamDetailWithQuestionsView.as_view(),
        name="exam-detail-with-questions",
    ),
]
