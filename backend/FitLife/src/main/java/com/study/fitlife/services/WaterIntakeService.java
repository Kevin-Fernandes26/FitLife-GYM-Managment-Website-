package com.study.fitlife.services;

import com.study.fitlife.dtos.WaterIntakeDto;

public interface WaterIntakeService {

    WaterIntakeDto addWater(WaterIntakeDto dto);

    Integer getTodayWater(Long userId);

}