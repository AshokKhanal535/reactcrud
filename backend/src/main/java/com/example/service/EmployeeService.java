package com.example.service;

import java.util.List;

import com.example.model.Employee;
import com.example.repo.EmployeeRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class EmployeeService {
    private final EmployeeRepository repo;

    public EmployeeService(EmployeeRepository repo) {
        this.repo = repo;
    }

    public List<Employee> findAll() {
        return repo.findAll();
    }

    public Employee findById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Employee not found"));
    }

    public Employee create(Employee employee) {
        employee.setId(null); // always insert, never overwrite
        return repo.save(employee);
    }

    public Employee update(Long id, Employee changes) {
        Employee existing = findById(id);
        existing.setName(changes.getName());
        existing.setEmail(changes.getEmail());
        existing.setDepartment(changes.getDepartment());
        return repo.save(existing);
    }

    public void delete(Long id) {
        repo.delete(findById(id));
    }

    public List<Employee> createAll(List<Employee> employees) {
        employees.forEach(e -> e.setId(null)); // always insert
        return repo.saveAll(employees);
    }
}
