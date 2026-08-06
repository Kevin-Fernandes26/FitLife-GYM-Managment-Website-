package com.study.fitlife.services;

import java.util.List;

import com.study.fitlife.dtos.GymDto;

public interface GymService {

    GymDto createGym(GymDto gymDto);

    List<GymDto> getAllGyms();

    GymDto getGymById(Long id);

    GymDto updateGym(Long id, GymDto gymDto);

    void deleteGym(Long id);
}