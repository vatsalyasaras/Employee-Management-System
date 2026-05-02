// import { Component, OnInit } from '@angular/core';
// import { Employee } from '../employee';
// import { CommonModule } from '@angular/common';
// import { EmployeeService } from '../employee-service';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-employee-list',
//   standalone: true, 
//   imports: [CommonModule],
//   templateUrl: './employee-list.html',
//   styleUrl: './employee-list.css',
// })
// export class EmployeeList implements OnInit {

//  employees: Employee[] = [];  
//   constructor(private empservice:EmployeeService,
//     private router:Router
//   ) {}

//    private getEmployees() {
//   this.empservice.getEmployeeList().subscribe({
//     next: (data) => {
//       console.log("DATA:", data);
//       this.employees = data;
//     },
//     error: (err) => {
//       console.error("ERROR:", err);
//     }
//   });
// }

//   viewEmployee(id:number){
//         this.router.navigate(['empdetails',id])

//   }
  
//   ngOnInit(): void {
//     this.getEmployees();
//   }

//   updateEmployee(id:number){
//     this.router.navigate(['updateemp',id])

//   }
//   deleteEmployee(id:number){
//     this.empservice.deleteEmployee(id).subscribe( data =>{
//       console.log(data);
//       this.getEmployees();
//     })
//   }
 
// }

import { Component, OnInit } from '@angular/core';
import { Employee } from '../employee';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../employee-service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs'; // 1. Import Observable

@Component({
  selector: 'app-employee-list',
  standalone: true, 
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit {

  // 2. Change type to Observable
  employees$!: Observable<Employee[]>; 

  constructor(private empservice: EmployeeService, private router: Router) {}

  ngOnInit(): void {
    this.reloadEmployees();
  }

  private reloadEmployees() {
    // 3. Assign the stream directly. No manual subscribe here!
    this.employees$ = this.empservice.getEmployeeList();
  }

  viewEmployee(id: number) {
    this.router.navigate(['empdetails', id]);
  }

  updateEmployee(id: number) {
    this.router.navigate(['updateemp', id]);
  }

  deleteEmployee(id: number) {
    this.empservice.deleteEmployee(id).subscribe({
      next: (data) => {
        console.log("Deleted:", data);
        this.reloadEmployees(); // 4. Refresh the Observable stream after delete
      },
      error: (err) => console.error(err)
    });
  }
}
