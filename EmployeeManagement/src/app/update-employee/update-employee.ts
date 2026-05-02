import { Component, OnInit } from '@angular/core';
import { Employee } from '../employee';
import { EmployeeService } from '../employee-service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-employee',
  imports: [CommonModule, FormsModule],
  templateUrl: './update-employee.html',
  styleUrl: './update-employee.css',
})
export class UpdateEmployee implements OnInit {

  id!: number;
  employee: Employee = new Employee();

  constructor(
    private route: ActivatedRoute,
    private empservice: EmployeeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];

    this.empservice.getEmployeeById(this.id).subscribe(data => {
      this.employee = data;
    });
  }

  onSubmit() {
    this.empservice.updateEmployee(this.id, this.employee).subscribe(() => {
      this.goToEmployeeList();
    },error=> console.log(error));
  }

  goToEmployeeList() {
    this.router.navigate(['/emplist']);
  }
}
