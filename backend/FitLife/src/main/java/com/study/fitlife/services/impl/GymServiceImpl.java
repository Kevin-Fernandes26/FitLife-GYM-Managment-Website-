package com.study.fitlife.services.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.study.fitlife.dtos.GymDto;
import com.study.fitlife.entities.Gym;
import com.study.fitlife.exceptions.ResourceNotFoundException;
import com.study.fitlife.repositories.GymRepository;
import com.study.fitlife.services.GymService;

@Service
public class GymServiceImpl implements GymService {

    @Autowired
    private GymRepository gymRepository;

    @Override
    public GymDto createGym(GymDto dto) {

        Gym gym = new Gym();

        gym.setGymName(dto.getGymName());
        gym.setOwnerName(dto.getOwnerName());
        gym.setAddress(dto.getAddress());
        gym.setCity(dto.getCity());
        gym.setPhone(dto.getPhone());
        gym.setEmail(dto.getEmail());
        gym.setOpeningTime(dto.getOpeningTime());
        gym.setClosingTime(dto.getClosingTime());
        gym.setDescription(dto.getDescription());

        return convertToDto(gymRepository.save(gym));
    }

    @Override
    public List<GymDto> getAllGyms() {

        return gymRepository.findAll()
                .stream()
                .map(this::convertToDto)
                .toList();
    }

    @Override
    public GymDto getGymById(Long id) {

        Gym gym = gymRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Gym not found with id: " + id));

        return convertToDto(gym);
    }

    @Override
    public GymDto updateGym(Long id, GymDto dto) {

        Gym gym = gymRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Gym not found with id: " + id));

        gym.setGymName(dto.getGymName());
        gym.setOwnerName(dto.getOwnerName());
        gym.setAddress(dto.getAddress());
        gym.setCity(dto.getCity());
        gym.setPhone(dto.getPhone());
        gym.setEmail(dto.getEmail());
        gym.setOpeningTime(dto.getOpeningTime());
        gym.setClosingTime(dto.getClosingTime());
        gym.setDescription(dto.getDescription());

        return convertToDto(gymRepository.save(gym));
    }

    @Override
    public void deleteGym(Long id) {

        if (!gymRepository.existsById(id)) {
            throw new ResourceNotFoundException(
                    "Gym not found with id: " + id);
        }

        gymRepository.deleteById(id);
    }

    private GymDto convertToDto(Gym gym) {

        return new GymDto(
                gym.getId(),
                gym.getGymName(),
                gym.getOwnerName(),
                gym.getAddress(),
                gym.getCity(),
                gym.getPhone(),
                gym.getEmail(),
                gym.getOpeningTime(),
                gym.getClosingTime(),
                gym.getDescription()
        );
    }
}