package com.study.fitlife.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import com.study.fitlife.dtos.RegisterTrainerDto;
import com.study.fitlife.entities.Trainer;
import com.study.fitlife.services.TrainerService;

@RestController
@RequestMapping("/api/trainers")
public class TrainerController {

    @Autowired
    private TrainerService trainerService;

    @PostMapping("/register")
    public Trainer registerTrainer(
            @Valid @RequestBody RegisterTrainerDto dto) {

        return trainerService.registerTrainer(dto);
    }

    @GetMapping
    public List<Trainer> getAllTrainers() {

        return trainerService.getAllTrainers();
    }

    @GetMapping("/{id}")
    public Trainer getTrainerById(
            @PathVariable Long id) {

        return trainerService.getTrainerById(id);
    }

    @PutMapping("/{id}")
    public Trainer updateTrainer(
            @PathVariable Long id,
            @RequestBody Trainer trainer) {

        return trainerService.updateTrainer(id, trainer);
    }

    @DeleteMapping("/{id}")
    public void deleteTrainer(
            @PathVariable Long id) {

        trainerService.deleteTrainer(id);
    }
}
