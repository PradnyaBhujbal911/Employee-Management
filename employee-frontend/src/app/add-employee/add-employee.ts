
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../employee';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css'
})
export class AddEmployee implements OnInit {

  employee = {
    firstName: '',
    lastName: '',
    email: '',
    department: '',
    salary: 0,
    joiningDate: ''
  };

  employeeId: number | null = null;

  constructor(
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    console.log('EDIT COMPONENT LOADED');
    this.employeeId = Number(this.route.snapshot.paramMap.get('id')) || null;

    console.log('Employee ID:', this.employeeId);

    if (this.employeeId) {
      this.employeeService.getEmployeeById(this.employeeId).subscribe(response => {
        console.log('Employee Data:', response);

        this.employee = {
          firstName: response.firstName,
          lastName: response.lastName,
          email: response.email,
          department: response.department,
          salary: response.salary,
          joiningDate: response.joiningDate
        };

        this.cdr.detectChanges();

        console.log('Form Employee:', JSON.stringify(this.employee));
      });
    }
  }

  saveEmployee() {
    if (this.employeeId) {
      this.employeeService.updateEmployee(this.employeeId, this.employee).subscribe({
        next: () => {
          alert('Employee Updated Successfully!');
          this.router.navigate(['/employees']);
        },
        error: () => alert('Something went wrong!')
      });
    } else {
      this.employeeService.addEmployee(this.employee).subscribe({
        next: (response) => {
          alert(response);
          this.router.navigate(['/employees']);
        },
        error: (error) => {
          alert(error.error?.data || error.error || 'Something went wrong!');
        }
      });
    }
  }
}
