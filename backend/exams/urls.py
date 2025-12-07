from django.urls import path
from .views import ExamDetailWithQuestionsView

urlpatterns = [
    path(
        "exams/<int:examid>/detail_with_questions/",
        ExamDetailWithQuestionsView.as_view(),
        name="exam-detail-with-questions",
    ),
]
