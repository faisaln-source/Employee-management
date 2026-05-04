import { Component, OnInit } from '@angular/core';
import { Employee } from '../employee';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../employee.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-employee-management',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './employee-management.component.html',
  styleUrl: './employee-management.component.css',
})
export class EmployeeManagementComponent implements OnInit {
  employees: Employee = new Employee();
  editMode: boolean = false;
  constructor(
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}
  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.editMode = true;
      this.employeeService.getEmployeeById(id).subscribe((data) => {
        this.employees = data;
      });
    }
  }

  saveEmployee() {
    if (this.editMode) {
      this.employeeService
        .updateEmployee(this.employees.id, this.employees)
        .subscribe((data) => {
          console.log(data);
        });
    } else {
      this.employeeService.addEmployee(this.employees).subscribe((data) => {
        console.log(data);
      });
    }
    this.router.navigate(['/employees']);
  }

  onSubmit() {
    this.saveEmployee();
  }
}
