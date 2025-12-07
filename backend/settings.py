INSTALLED_APPS = [
    # ...
    'rest_framework',
    'corsheaders',
    'exams',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    # ...
]

CORS_ALLOW_ALL_ORIGINS = True  # for dev; later restrict to your React domain

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'onlineexam',          # your DB name
        'USER': 'admin',                   # your DB user
        'PASSWORD': 'admin123',
        'HOST': 'database-1.cfwyuaeieyln.us-east-2.rds.amazonaws.com',
        'PORT': '3306',
        'OPTIONS': {
            'init_command': "SET sql_mode='STRICT_TRANS_TABLES'",
        }
    }
}

ALLOWED_HOSTS = ["*"]

