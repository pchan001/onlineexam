from rest_framework import serializers
from .models import User, ExamPaper, Question, Choice, ExamSession, Response, ExamHistory


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['userid', 'name', 'email']


class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['userid', 'name', 'email', 'password']
        extra_kwargs = {'password': {'write_only': True}}


class ChoiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Choice
        fields = ['choiceid', 'text', 'is_correct']


class QuestionSerializer(serializers.ModelSerializer):
    choices = ChoiceSerializer(many=True, read_only=True)

    class Meta:
        model = Question
        fields = ['questionid', 'text', 'marks', 'display_order', 'choices']


class ExamPaperListSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExamPaper
        fields = ['examid', 'title', 'description', 'status']


class ExamPaperDetailSerializer(serializers.ModelSerializer):
    questions = QuestionSerializer(many=True, read_only=True)

    class Meta:
        model = ExamPaper
        fields = ['examid', 'title', 'description', 'status', 'questions']


class ExamSessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExamSession
        fields = ['sessionid', 'user', 'exam', 'start_datetime', 'end_datetime']


class ResponseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Response
        fields = ['responseid', 'session', 'question', 'choice_selected', 'is_correct']


class ExamHistorySerializer(serializers.ModelSerializer):
    exam_title = serializers.CharField(source='exam.title', read_only=True)

    class Meta:
        model = ExamHistory
        fields = ['historyid', 'exam', 'exam_title', 'submitted_date', 'score']

# exams/serializers.py
from rest_framework import serializers
from .models import ExamPaper, Question, Choice

class ChoiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Choice
        fields = ["choiceid", "text", "is_correct"]  # you can omit is_correct in UI


class QuestionWithChoicesSerializer(serializers.ModelSerializer):
    choices = ChoiceSerializer(many=True, read_only=True)

    class Meta:
        model = Question
        fields = ["questionid", "text", "marks", "display_order", "choices"]


class ExamDetailSerializer(serializers.ModelSerializer):
    questions = QuestionWithChoicesSerializer(many=True, read_only=True)

    class Meta:
        model = ExamPaper
        fields = ["examid", "title", "description", "questions"]
