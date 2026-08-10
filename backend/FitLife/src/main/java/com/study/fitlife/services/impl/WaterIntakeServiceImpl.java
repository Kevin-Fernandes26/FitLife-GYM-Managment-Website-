package com.study.fitlife.services.impl;


import java.time.LocalDate;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.study.fitlife.dtos.WaterIntakeDto;
import com.study.fitlife.entities.User;
import com.study.fitlife.entities.WaterIntake;
import com.study.fitlife.repositories.UserRepository;
import com.study.fitlife.repositories.WaterIntakeRepository;
import com.study.fitlife.services.WaterIntakeService;

@Service
public class WaterIntakeServiceImpl implements WaterIntakeService {

    @Autowired
    private WaterIntakeRepository waterIntakeRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public WaterIntakeDto addWater(WaterIntakeDto dto) {

        User user = userRepository.findById(dto.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        int currentTotal = getTodayWater(dto.getUserId());
        int requestedAmount = dto.getIntakeMl();
        int amountToSave = requestedAmount < 0
                ? Math.max(requestedAmount, -currentTotal)
                : requestedAmount;

        WaterIntake water = new WaterIntake();

        water.setUser(user);
        water.setIntakeMl(amountToSave);
        water.setIntakeDate(LocalDate.now());
        System.out.println("Saving water: " + dto.getUserId() + " " + dto.getIntakeMl());
        

        WaterIntake saved = waterIntakeRepository.save(water);
        
        System.out.println("Saved ID = " + saved.getId());

        return new WaterIntakeDto(
                saved.getId(),
                saved.getUser().getId(),
                saved.getIntakeMl(),
                saved.getIntakeDate()
        );
    }

    @Override
    public Integer getTodayWater(Long userId) {

        return waterIntakeRepository
                .findByUserIdAndIntakeDate(userId, LocalDate.now())
                .stream()
                .mapToInt(WaterIntake::getIntakeMl)
                .sum();
    }

}
