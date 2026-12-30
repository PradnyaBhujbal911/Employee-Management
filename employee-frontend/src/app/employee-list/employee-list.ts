
import { Component, OnInit, signal } from '@angular/core';
import { EmployeeService } from '../employee';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList implements OnInit {

  employees = signal<any[]>([]);

  constructor(
    private employeeService: EmployeeService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.getEmployees();
  }

  getEmployees() {
    this.employeeService.getAllEmployees().subscribe(response => {
      this.employees.set(response);
      console.log(this.employees());
    });
  }

  editEmployee(id: number) {
    this.router.navigate(['/edit-employee', id]);
  }

  deleteEmployee(id: number) {
    this.employeeService.deleteEmployee(id).subscribe(() => {
      alert('Employee Deleted Successfully!');
      this.getEmployees();
    });
  }
}
