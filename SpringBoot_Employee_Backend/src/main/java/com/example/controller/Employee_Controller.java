package com.example.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.exception.ResourceNotFound;
import com.example.model.Employee;
import com.example.repository.Employee_Repository;

@RestController
@RequestMapping("/api/")
@CrossOrigin(origins = "http://localhost:4200") 
public class Employee_Controller {
	
	@Autowired
	private Employee_Repository er;
	
	//get All Employees
	@GetMapping("/employees")
	public List<Employee> getAllEmployee(){
		return er.findAll();
	}
	
	

	//create Employees
	@PostMapping("/employees")
	public Employee createEmployee(@RequestBody Employee emp) {
		return er.save(emp);
		
	}
	
	//get Employee by id
	@GetMapping("/employees/{id}")
	public ResponseEntity<Employee> getEmployeeById(@PathVariable Long id) {
		Employee employee=er.findById(id).orElseThrow(()-> new ResourceNotFound("Employee not exist with id: "+id));
		return ResponseEntity.ok(employee);   
	}
	
	//update Employee
	@PutMapping("/employees/{id}")
	public ResponseEntity<Employee> updateEmployee( @PathVariable long id, @RequestBody Employee emp) {
		Employee employee=er.findById(id).orElseThrow(()-> new ResourceNotFound("Employee not exist with id: "+id));
		employee.setFirstName(emp.getFirstName());
		employee.setLastName(emp.getLastName());
		employee.setEmailId(emp.getEmailId());
		employee.setSalary((long) emp.getSalary());
		
		Employee updatedEmployee=er.save(employee);
		return ResponseEntity.ok(updatedEmployee);
	}
	
	
	//delete Employee
	@DeleteMapping("/employees/{id}")
	public ResponseEntity<Map<String, Boolean>> deleteEmployee(@PathVariable Long id){
		Employee employee=er.findById(id).orElseThrow(()-> new ResourceNotFound("Employee not exist with id: "+id));
		er.delete(employee);
		Map<String,Boolean> response= new HashMap<>();
		response.put("Deleted", Boolean.TRUE);
		return ResponseEntity.ok(response);
		
	}
	
	

}
