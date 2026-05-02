import { Component } from '@angular/core';
import { Employee } from '../employee';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../employee-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-employee',
  imports: [FormsModule],
  templateUrl: './create-employee.html',
  styleUrl: './create-employee.css',
})
export class CreateEmployee {

  employee:Employee =new Employee();

  constructor(private empservice:EmployeeService,
    private router:Router
  ){}

  ngOnInit():void{}
  saveEmployee(){
    this.empservice.createEmployee(this.employee).subscribe(data =>{
      console.log(data);
      this.goToEmployeeList();
    })
  }
  goToEmployeeList(){
    this.router.navigate(['/emplist'])
  }
  onSubmit(){
    this.saveEmployee();
    console.log(this.employee);

  }
}




