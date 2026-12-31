from django.urls import path
from employee import views

urlpatterns = [
    path('', views.show),
    path('edit/<int:id>', views.show),
    path('delete/<int:id>', views.delete),
]