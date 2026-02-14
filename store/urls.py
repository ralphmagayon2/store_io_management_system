# store-app store/urls.py
from django.urls import path
from . import views

app_name = 'store'

urlpatterns = [
    path("dashboard/", views.dashboard, name="dashboard"),
    path("inventory/", views.inventory_list, name="inventory_list"),
    path("inventory/<int:id>", views.inventory_detail, name="inventory_detail"),
    path("sell", views.sell_item, name="sell"),
    path("sales/", views.sales_list, name="sales_list"),
    path("report/daily/", views.daily_report, name="daily_report"),
    path("alert/low-stock/", views.low_stock_alert, name="low_stock_alert"),

    path("test-base/", views.test_base),
]
