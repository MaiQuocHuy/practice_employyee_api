package com.example.demo.dtos;

import java.time.LocalDate;

import com.example.demo.models.Gender;

import lombok.Data;

@Data
public class EmployeeResponseDto {
    private Long id;
    private String fullName;
    private String email;
    private LocalDate dateOfBirth;
    private Gender gender;
    private String phoneNumber;
    private Boolean active;

}
