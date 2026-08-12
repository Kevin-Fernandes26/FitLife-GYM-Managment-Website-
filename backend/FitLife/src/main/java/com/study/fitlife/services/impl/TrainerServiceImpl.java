package com.study.fitlife.services.impl;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.study.fitlife.dtos.RegisterTrainerDto;
import com.study.fitlife.entities.Trainer;
import com.study.fitlife.entities.User;
import com.study.fitlife.enums.Role;
import com.study.fitlife.repositories.TrainerRepository;
import com.study.fitlife.repositories.UserRepository;
import com.study.fitlife.services.TrainerService;
import com.study.fitlife.exceptions.ResourceNotFoundException;

@Service
public class TrainerServiceImpl implements TrainerService {

    @Autowired
    private TrainerRepository trainerRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public Trainer registerTrainer(RegisterTrainerDto dto) {

        if (userRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();

        user.setFirstName(dto.getFirstName());
        user.setLastName(dto.getLastName());
        user.setEmail(dto.getEmail());

        user.setPassword(
                passwordEncoder.encode(dto.getPassword())
        );

        user.setPhone(dto.getPhone());
        user.setAge(dto.getAge());
        user.setRole(Role.TRAINER);
        user.setActive(true);
        user.setCreatedAt(LocalDateTime.now());

        User savedUser = userRepository.save(user);

        Trainer trainer = new Trainer();

        trainer.setUser(savedUser);
        trainer.setSpecialization(dto.getSpecialization());
        trainer.setYearsOfExperience(dto.getYearsOfExperience());
        trainer.setQualification(dto.getQualification());
        trainer.setBio(dto.getBio());

        trainer.setRating(0.0);
        trainer.setAvailable(true);
        trainer.setActive(true);
        trainer.setCreatedAt(LocalDateTime.now());

        return trainerRepository.save(trainer);
    }

    @Override
    public Trainer updateTrainer(Long id, Trainer trainer) {

        Trainer existingTrainer = trainerRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Trainer not found"));

        existingTrainer.setSpecialization(
                trainer.getSpecialization());

        existingTrainer.setYearsOfExperience(
                trainer.getYearsOfExperience());

        existingTrainer.setQualification(
                trainer.getQualification());

        existingTrainer.setBio(
                trainer.getBio());

        existingTrainer.setRating(
                trainer.getRating());

        existingTrainer.setAvailable(
                trainer.getAvailable());

        existingTrainer.setActive(
                trainer.getActive());

        return trainerRepository.save(existingTrainer);
    }

    @Override
    public Trainer getTrainerById(Long id) {

        return trainerRepository.findById(id)
        		.orElseThrow(() ->
        	    new ResourceNotFoundException("Trainer not found with id: " + id)
        	);
    }

    @Override
    public List<Trainer> getAllTrainers() {

        return trainerRepository.findByUserRole(Role.TRAINER);
    }

    @Override
    public void deleteTrainer(Long id) {

        if (!trainerRepository.existsById(id)) {
            throw new RuntimeException("Trainer not found");
        }

        trainerRepository.deleteById(id);
    }
}
