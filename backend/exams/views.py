"""
    Team: SWE4724 Capstone Project - Fall 2025
    Owner: Preethi Chandrashekar
    Client/Mentor: Prof. Yan Huang
    Description: The view file defines the pages/views used to display the information on the layouts, pages
"""
from django.contrib.auth.hashers import make_password, check_password
from django.utils import timezone
from rest_framework import generics, status, viewsets
from rest_framework.response import Response
from rest_framework.decorators import api_view, action

from .models import User, ExamPaper, ExamSession, Response as Answer, ExamHistory
from .serializers import (
    RegisterSerializer,
    UserSerializer,
    ExamPaperListSerializer,
    ExamPaperDetailSerializer,
    ExamSessionSerializer,
    ResponseSerializer,
    ExamHistorySerializer,
)


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer

    def perform_create(self, serializer):
        password = serializer.validated_data["password"]
        serializer.save(password=make_password(password))


@api_view(["POST"])
def login_view(request):
    email = request.data.get("email")
    password = request.data.get("password")
    try:
        user = User.objects.get(email=email)
        if check_password(password, user.password):
            return Response(UserSerializer(user).data)
        return Response({"detail": "Invalid credentials"}, status=status.HTTP_400_BAD_REQUEST)
    except User.DoesNotExist:
        return Response({"detail": "User not found"}, status=status.HTTP_404_NOT_FOUND)


@api_view(["POST"])
def forgot_password(request):
    email = request.data.get("email")
    if User.objects.filter(email=email).exists():
        return Response({"detail": "Password reset link sent (mock)."})
    return Response({"detail": "Email not found."}, status=status.HTTP_404_NOT_FOUND)


class ExamPaperViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ExamPaper.objects.all()
    serializer_class = ExamPaperListSerializer

    @action(detail=True, methods=["get"])
    def detail_with_questions(self, request, pk=None):
        exam = self.get_object()
        serializer = ExamPaperDetailSerializer(exam)
        return Response(serializer.data)


class ExamSessionViewSet(viewsets.ModelViewSet):
    queryset = ExamSession.objects.all()
    serializer_class = ExamSessionSerializer

    @action(detail=True, methods=["post"])
    def end(self, request, pk=None):
        session = self.get_object()
        session.end_datetime = timezone.now()
        session.save()
        return Response(self.get_serializer(session).data)


class ResponseViewSet(viewsets.ModelViewSet):
    queryset = Answer.objects.all()
    serializer_class = ResponseSerializer


class ExamHistoryViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = ExamHistorySerializer

    def get_queryset(self):
        user_id = self.request.query_params.get("user")
        qs = ExamHistory.objects.all()
        if user_id:
            qs = qs.filter(user_id=user_id)
        return qs

# exams/views.py
from rest_framework.generics import RetrieveAPIView
from .models import ExamPaper
from .serializers import ExamDetailSerializer

class ExamDetailWithQuestionsView(RetrieveAPIView):
    queryset = ExamPaper.objects.all()
    serializer_class = ExamDetailSerializer
    lookup_field = "examid"
