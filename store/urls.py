# store-app store/urls.py
from django.urls import path
from . import views

app_name = 'store'

urlpatterns = [
    path("dashboard/", views.dashboard, name="dashboard"),

    # Inventory
    path("inventory/", views.inventory_list, name="inventory_list"),
    path("inventory/add/", views.inventory_form, name="inventory_add"),
    path("inventory/<int:id>", views.inventory_detail, name="inventory_detail"),
    path("inventory/<int:id>/edit/", views.inventory_form, name="inventory_edit"),
    
    # Sales
    path("sell/", views.sell_item, name="sell"),
    path("sales/", views.sales_list, name="sales_list"),
    path("sales/<int:id>/receipt/", views.sale_receipt, name="sale_receipt"),

    # Reports
    path("report/daily/", views.daily_report, name="daily_report"),
    path("alert/low-stock/", views.low_stock_alert, name="low_stock_alert"),

    # Settings
    path("settings/", views.settings, name="settings"),

    path("test-base/", views.test_base),
]
