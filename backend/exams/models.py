from django.db import models


class User(models.Model):
    userid = models.AutoField(primary_key=True, db_column='userid')
    name = models.CharField(max_length=100)
    email = models.CharField(max_length=150, unique=True)
    password = models.CharField(max_length=255)  # store hashed pwd in real app
    created_at = models.DateTimeField(auto_now_add=True, db_column='created_at')
    updated_at = models.DateTimeField(auto_now=True, null=True, db_column='updated_at')

    class Meta:
        db_table = 'users'

    def __str__(self):
        return self.email


class ExamPaper(models.Model):
    examid = models.AutoField(primary_key=True, db_column='examid')
    title = models.CharField(max_length=200)
    description = models.TextField(null=True, blank=True)
    status = models.CharField(max_length=20, default='DRAFT')
    created_at = models.DateTimeField(auto_now_add=True, db_column='created_at')
    updated_at = models.DateTimeField(auto_now=True, null=True, db_column='updated_at')

    class Meta:
        db_table = 'exam_papers'

    def __str__(self):
        return self.title


class Question(models.Model):
    questionid = models.AutoField(primary_key=True, db_column='questionid')
    exam = models.ForeignKey(ExamPaper, on_delete=models.CASCADE, db_column='examid', related_name='questions')
    text = models.TextField()
    marks = models.DecimalField(max_digits=5, decimal_places=2, default=1.0)
    display_order = models.PositiveIntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True, db_column='created_at')
    updated_at = models.DateTimeField(auto_now=True, null=True, db_column='updated_at')

    class Meta:
        db_table = 'questions'
        ordering = ['display_order']


class Choice(models.Model):
    choiceid = models.AutoField(primary_key=True, db_column='choiceid')
    question = models.ForeignKey(Question, on_delete=models.CASCADE, db_column='questionid', related_name='choices')
    text = models.TextField()
    is_correct = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True, db_column='created_at')
    updated_at = models.DateTimeField(auto_now=True, null=True, db_column='updated_at')

    class Meta:
        db_table = 'choices'


class ExamSession(models.Model):
    sessionid = models.AutoField(primary_key=True, db_column='sessionid')
    user = models.ForeignKey(User, on_delete=models.CASCADE, db_column='userid', related_name='sessions')
    exam = models.ForeignKey(ExamPaper, on_delete=models.CASCADE, db_column='examid', related_name='sessions')
    start_datetime = models.DateTimeField(auto_now_add=True, db_column='start_datetime')
    end_datetime = models.DateTimeField(null=True, blank=True, db_column='end_datetime')

    class Meta:
        db_table = 'exam_sessions'


class Response(models.Model):
    responseid = models.AutoField(primary_key=True, db_column='responseid')
    session = models.ForeignKey(ExamSession, on_delete=models.CASCADE, db_column='sessionid', related_name='responses')
    question = models.ForeignKey(Question, on_delete=models.CASCADE, db_column='questionid')
    choice_selected = models.ForeignKey(Choice, null=True, blank=True,
                                        on_delete=models.SET_NULL, db_column='choice_selected')
    is_correct = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True, db_column='created_at')
    updated_at = models.DateTimeField(auto_now=True, null=True, db_column='updated_at')

    class Meta:
        db_table = 'responses'


class ExamHistory(models.Model):
    historyid = models.AutoField(primary_key=True, db_column='historyid')
    user = models.ForeignKey(User, on_delete=models.CASCADE, db_column='userid', related_name='history')
    exam = models.ForeignKey(ExamPaper, on_delete=models.CASCADE, db_column='examid', related_name='history')
    submitted_date = models.DateTimeField(auto_now_add=True, db_column='submitted_date')
    score = models.DecimalField(max_digits=6, decimal_places=2, default=0.0)

    class Meta:
        db_table = 'exam_history'

