// import { Component, OnInit } from '@angular/core';
import { Employee } from '../employee';
import { ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../employee-service';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs'; // 1. Import Observable
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-details.html',
  styleUrl: './employee-details.css',
})
export class EmployeeDetails implements OnInit {
  id!: number;
  employee$!: Observable<Employee>;

  constructor(
    private route: ActivatedRoute,
    private empservice: EmployeeService
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.employee$ = this.empservice.getEmployeeById(this.id);
  }
}