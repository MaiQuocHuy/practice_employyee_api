package com.example.demo.services;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.example.demo.dtos.CreateEmployeeDto;
import com.example.demo.dtos.EmployeeResponseDto;
import com.example.demo.dtos.UpdateEmployeeDto;
import com.example.demo.models.Employee;
import com.example.demo.repositories.EmployeeRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class EmployeeService {
    private final EmployeeRepository employeeRepository;
    private final PasswordService passwordService;

    public List<EmployeeResponseDto> getAllEmployees() {
        return employeeRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public EmployeeResponseDto getEmployeeById(Long id) {
        Employee employee = employeeRepository.findById(id).orElse(null);
        if (employee != null) {
            // EmployeeResponseDto dto = new EmployeeResponseDto();
            // dto.setId(employee.getId());
            // dto.setFullName(employee.getFullName());
            // dto.setEmail(employee.getEmail());
            // dto.setDateOfBirth(employee.getDateOfBirth());
            // dto.setGender(employee.getGender());
            // dto.setPhoneNumber(employee.getPhoneNumber());
            // dto.setActive(employee.getActive());
            return convertToDto(employee);
        }
        return null;
    }

    public EmployeeResponseDto createEmployee(CreateEmployeeDto employee) {
        if (employeeRepository.existsByEmail(employee.getEmail())) {
            throw new IllegalArgumentException("Email already exists");
        }

        Employee newEmployee = new Employee();
        newEmployee.setFullName(employee.getFullName());
        newEmployee.setEmail(employee.getEmail());
        newEmployee.setDateOfBirth(employee.getDateOfBirth());
        newEmployee.setGender(employee.getGender());
        newEmployee.setPhoneNumber(employee.getPhoneNumber());
        newEmployee.setActive(employee.getActive());
        newEmployee.setHashPassword(passwordService.encodePassword(employee.getPassword()));
        employeeRepository.save(newEmployee);

        // EmployeeResponseDto newResponseDto = new EmployeeResponseDto();
        // newResponseDto.setId(newEmployee.getId());
        // newResponseDto.setFullName(employee.getFullName());
        // newResponseDto.setEmail(employee.getEmail());
        // newResponseDto.setDateOfBirth(employee.getDateOfBirth());
        // newResponseDto.setGender(employee.getGender());
        // newResponseDto.setPhoneNumber(employee.getPhoneNumber());
        // newResponseDto.setActive(employee.getActive());

        return convertToDto(newEmployee);
    }

    public EmployeeResponseDto updateEmployee(Long id, UpdateEmployeeDto employeeDto) {
        Employee existingEmployee = employeeRepository.findById(id).orElse(null);
        if (existingEmployee != null) {
            existingEmployee.setFullName(employeeDto.getFullName());
            existingEmployee.setDateOfBirth(employeeDto.getDateOfBirth());
            existingEmployee.setGender(employeeDto.getGender());
            existingEmployee.setActive(employeeDto.getActive());
            existingEmployee.setPhoneNumber(employeeDto.getPhoneNumber());
            employeeRepository.save(existingEmployee);

            // EmployeeResponseDto dto = new EmployeeResponseDto();
            // dto.setId(existingEmployee.getId());
            // dto.setFullName(existingEmployee.getFullName());
            // dto.setEmail(existingEmployee.getEmail());
            // dto.setDateOfBirth(existingEmployee.getDateOfBirth());
            // dto.setGender(existingEmployee.getGender());
            // dto.setPhoneNumber(existingEmployee.getPhoneNumber());
            // dto.setActive(existingEmployee.getActive());
            return convertToDto(existingEmployee);
        }
        return null;
    }

    public boolean deleteEmployee(Long id) {
        if (employeeRepository.existsById(id)) {
            employeeRepository.deleteById(id);
            return true;
        }
        return false;
    }

    private EmployeeResponseDto convertToDto(Employee employee) {
        EmployeeResponseDto dto = new EmployeeResponseDto();
        dto.setId(employee.getId());
        dto.setFullName(employee.getFullName());
        dto.setEmail(employee.getEmail());
        dto.setDateOfBirth(employee.getDateOfBirth());
        dto.setGender(employee.getGender());
        dto.setPhoneNumber(employee.getPhoneNumber());
        dto.setActive(employee.getActive());
        return dto;
    }
}
