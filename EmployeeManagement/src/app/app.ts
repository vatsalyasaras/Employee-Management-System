import { Component, signal } from '@angular/core';
import { EmployeeList } from './employee-list/employee-list';
import { RouterLink, RouterOutlet } from "@angular/router";
import { RouterLinkWithHref } from "@angular/router";
import { CreateEmployee } from './create-employee/create-employee';

@Component({
  selector: 'app-root',
  standalone: true,   
  imports: [EmployeeList, RouterOutlet, RouterLink, RouterLinkWithHref,CreateEmployee],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('EmployeeManagement');
}