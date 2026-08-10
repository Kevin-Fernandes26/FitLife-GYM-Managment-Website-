package com.study.fitlife.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.study.fitlife.dtos.WaterIntakeDto;
import com.study.fitlife.services.WaterIntakeService;

@RestController
@RequestMapping("/api/water")
public class WaterIntakeController {

    @Autowired
    private WaterIntakeService waterIntakeService;

    // Add water intake
    @PostMapping
    public ResponseEntity<WaterIntakeDto> addWater(
            @RequestBody WaterIntakeDto dto) {

        return ResponseEntity.ok(
                waterIntakeService.addWater(dto));
    }

    // Get today's total water intake
    @GetMapping("/{userId}")
    public ResponseEntity<Integer> getTodayWater(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                waterIntakeService.getTodayWater(userId));
    }

}