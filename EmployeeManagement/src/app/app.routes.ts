import { Routes } from '@angular/router';
import { EmployeeList } from './employee-list/employee-list';
import { CreateEmployee } from './create-employee/create-employee';
import { UpdateEmployee } from './update-employee/update-employee';
import { EmployeeDetails } from './employee-details/employee-details';

export const routes: Routes = [
    {path:"emplist", component:EmployeeList},
    {path:"createemp", component:CreateEmployee},
    {path:"updateemp/:id", component:UpdateEmployee},
    {path:"empdetails/:id", component:EmployeeDetails}
];
