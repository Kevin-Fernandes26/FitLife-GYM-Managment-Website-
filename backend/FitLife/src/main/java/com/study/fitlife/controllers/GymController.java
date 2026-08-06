package com.study.fitlife.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.study.fitlife.dtos.GymDto;
import com.study.fitlife.services.GymService;

@RestController
@RequestMapping("/api/gyms")
public class GymController {

    @Autowired
    private GymService gymService;

    @PostMapping
    public ResponseEntity<GymDto> createGym(@RequestBody GymDto gymDto) {
        return ResponseEntity.ok(gymService.createGym(gymDto));
    }

    @GetMapping
    public ResponseEntity<List<GymDto>> getAllGyms() {
        return ResponseEntity.ok(gymService.getAllGyms());
    }

    @GetMapping("/{id}")
    public ResponseEntity<GymDto> getGymById(@PathVariable Long id) {
        return ResponseEntity.ok(gymService.getGymById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<GymDto> updateGym(
            @PathVariable Long id,
            @RequestBody GymDto gymDto) {

        return ResponseEntity.ok(gymService.updateGym(id, gymDto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteGym(@PathVariable Long id) {

        gymService.deleteGym(id);
        return ResponseEntity.ok("Gym deleted successfully");
    }
}