from django.shortcuts import render, redirect
from django.forms import modelform_factory
from employee.models import Employee

EmployeeForm = modelform_factory(Employee, fields="__all__", labels={
    'eid': 'Employee ID', 'ename': 'Name', 'eemail': 'Email', 'econtact': 'Contact'
})
# Create, Read and Update
def show(request, id=None):
    employee = Employee.objects.filter(id=id).first()
    form = EmployeeForm(request.POST or None, instance=employee)
    if form.is_valid():
        form.save()
        return redirect('/')
    return render(request, 'index.html', {'form': form, 'employees': Employee.objects.all()})

# Delete
def delete(request, id):
    Employee.objects.filter(id=id).delete()
    return redirect('/')