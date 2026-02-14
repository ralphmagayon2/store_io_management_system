# accounts-app store/views.py
from django.shortcuts import render

def login_view(request):
    return render(request, "accounts/login.html")

def profile(request):
    return render(request, "accounts/profile.html")

def logout_view(request):
    return render(request, "accounts/logout.html")