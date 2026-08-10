package com.study.fitlife.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateRazorpayOrderRequest {

    private Long userId;

    private Long membershipId;
}