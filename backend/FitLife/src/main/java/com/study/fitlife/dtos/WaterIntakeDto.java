package com.study.fitlife.dtos;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WaterIntakeDto {

    private Long id;

    private Long userId;

    private Integer intakeMl;

    private LocalDate intakeDate;
}