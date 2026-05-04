import { Component, OnInit } from '@angular/core';
import { Employee } from '../employee';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../employee.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css',
})
export class EmployeeListComponent implements OnInit {
  employees!: Employee[];

  constructor(
    private employeeService: EmployeeService,
    private router: Router,
  ) {}
  ngOnInit(): void {
    this.getEmployees();
  }

  private getEmployees() {
    // this.employees = [
    //   {
    //     id: 1,
    //     firstName: 'John',
    //     lastName: 'Doe',
    //     emailId: 'john.doe@example.com',
    //   },
    //   {
    //     id: 2,
    //     firstName: 'Jane',
    //     lastName: 'Smith',
    //     emailId: 'jane.smith@example.com',
    //   },
    // ];
    this.employeeService.getEmployees().subscribe((data) => {
      this.employees = data;
    });
  }
  updateEmployee(id: number) {
    this.router.navigate(['/edit-employees', id]);
  }

  deleteEmployee(id: number) {
    this.employeeService.deleteEmployee(id).subscribe((data) => {
      console.log(data);
      this.getEmployees();
    });
  }
  viewEmployee(id: number) {
    this.router.navigate(['/view-employees', id]);
  }
}
