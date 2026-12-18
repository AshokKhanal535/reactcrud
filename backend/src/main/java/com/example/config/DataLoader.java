package com.example.config;

import com.example.model.Employee;
import com.example.repo.EmployeeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner loadEmployees(EmployeeRepository repo) {
        return args -> {
            if (repo.count() > 0) {
                return; // already has data, don't duplicate
            }
            repo.save(employee("Alice Johnson", "alice@example.com", "Engineering"));
            repo.save(employee("Bob Smith", "bob@example.com", "HR"));
            repo.save(employee("Carol White", "carol@example.com", "Finance"));
            repo.save(employee("David Brown", "david@example.com", "Marketing"));
            repo.save(employee("Eva Green", "eva@example.com", "Engineering"));
        };
    }

    private Employee employee(String name, String email, String department) {
        Employee e = new Employee();
        e.setName(name);
        e.setEmail(email);
        e.setDepartment(department);
        return e;
    }
}