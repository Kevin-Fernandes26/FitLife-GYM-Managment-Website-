package com.study.fitlife.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class RazorpayOrderResponse {

    private String orderId;

    private String keyId;

    private Long amount;

    private String currency;
}