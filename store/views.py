from django.shortcuts import render, redirect
from django.contrib import messages

def dashboard(request):
    # Sample data
    context = {
        'total_sales': 1247,
        'total_revenue': 342890,
        'products_count': 89,
        'low_stock_count': 8,
    }
    return render(request, "store/dashboard.html", context)

def inventory_list(request):
    # Sample products
    products = [
        {'id': 1, 'name': 'Product A', 'price': 299.00, 'stock': 45, 'category': 'electronics'},
        {'id': 2, 'name': 'Product B', 'price': 450.00, 'stock': 20, 'category': 'clothing'},
        {'id': 3, 'name': 'Product C', 'price': 150.00, 'stock': 3, 'category': 'food'},
        {'id': 4, 'name': 'Product D', 'price': 200.00, 'stock': 0, 'category': 'accessories'},
    ]
    
    context = {
        'products': products,
    }
    return render(request, "store/inventory_list.html", context)

def inventory_detail(request, id):
    # Sample product detail
    product = {
        'id': id,
        'name': f'Product {id}',
        'price': 299.00,
        'stock': 45,
        'category': 'electronics',
    }
    
    context = {
        'product': product,
    }
    return render(request, "store/inventory_detail.html", context)

def inventory_form(request, id=None):
    """Add or Edit product"""
    if request.method == 'POST':
        messages.success(request, 'Product saved successfully!')
        return redirect('store:inventory_list')
    
    # For edit mode
    product = None
    if id:
        product = {
            'id': id,
            'name': f'Product {id}',
            'price': 299.00,
            'stock': 45,
            'category': 'electronics',
        }
    
    context = {
        'product': product,
    }
    return render(request, "store/inventory_form.html", context)

def sell_item(request):
    # Sample products for POS
    products = [
        {'id': 1, 'name': 'Product 1', 'price': 299.00, 'stock': 45, 'category': 'electronics'},
        {'id': 2, 'name': 'Product 2', 'price': 450.00, 'stock': 20, 'category': 'clothing'},
        {'id': 3, 'name': 'Product 3', 'price': 150.00, 'stock': 3, 'category': 'food'},
    ]
    
    context = {
        'products': products,
    }
    return render(request, "store/sell.html", context)

def sales_list(request):
    # Sample sales
    sales = [
        {'id': 1, 'transaction_id': 'TXN-12345', 'date': '2024-01-20', 'amount': 897.00, 'status': 'completed'},
        {'id': 2, 'transaction_id': 'TXN-12344', 'date': '2024-01-20', 'amount': 450.00, 'status': 'completed'},
    ]
    
    context = {
        'sales': sales,
    }
    return render(request, "store/sales_list.html", context)

def sale_receipt(request, id):
    """Display printable receipt"""
    sale = {
        'id': id,
        'transaction_id': f'TXN-{id}',
        'date': '2024-01-20 10:30 AM',
    }
    
    context = {
        'sale': sale,
    }
    return render(request, "store/sale_receipt.html", context)

def daily_report(request):
    return render(request, "store/daily_report.html")

def low_stock_alert(request):
    # Sample low stock products
    products = [
        {'id': 1, 'name': 'Product A', 'stock': 0, 'status': 'out'},
        {'id': 2, 'name': 'Product B', 'stock': 3, 'status': 'critical'},
        {'id': 3, 'name': 'Product C', 'stock': 7, 'status': 'low'},
    ]
    
    context = {
        'products': products,
    }
    return render(request, "store/low_stock_alert.html", context)

def settings(request):
    return render(request, "store/settings.html")

def test_base(request):
    return render(request, "base.html")