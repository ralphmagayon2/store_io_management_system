# store-apps store/views.py
from django.shortcuts import render

def dashboard(request):
    return render(request, "store/dashboard.html")

def inventory_list(request):
    return render(request, "store/inventory_list.html")

def inventory_detail(request, id):
    return render(request, "store/inventory_detail.html", {"id": id})

def sell_item(request):
    return render(request, "store/sell.html")

def sales_list(request):
    return render(request, "store/sales_list.html")

def daily_report(request):
    return render(request, "store/daily_report.html")

def low_stock_alert(request):
    return render(request, "store/low_stock_alert.html")

def test_base(request):
    return render(request, "base.html")