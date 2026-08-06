package com.study.fitlife.services;

import java.util.List;

import com.study.fitlife.dtos.RegisterTrainerDto;
import com.study.fitlife.entities.Trainer;

public interface TrainerService {

    Trainer registerTrainer(RegisterTrainerDto dto);

    Trainer updateTrainer(Long id, Trainer trainer);

    Trainer getTrainerById(Long id);

    List<Trainer> getAllTrainers();

    void deleteTrainer(Long id);
}