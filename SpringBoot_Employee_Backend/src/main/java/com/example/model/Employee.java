package com.example.model;

import jakarta.persistence.*;

@Entity
@Table(name = "employee_management")
public class Employee {

    @Id
    private Long id;  

    @Column(name = "first_name" ,length=20)
    private String firstName;

    @Column(name = "last_name" ,length=20)
    private String lastName;

    @Column(name = "email_id",length=30)
    private String emailId;

    private Long salary;

    public Employee() {}

    public Employee(Long id, String firstName, String lastName, String emailId, Long salary) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.emailId = emailId;
        this.salary = salary;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getEmailId() {
        return emailId;
    }

    public void setEmailId(String emailId) {
        this.emailId = emailId;
    }

    public double getSalary() {
        return salary;
    }

    public void setSalary(Long salary) {
        this.salary = salary;
    }
}
