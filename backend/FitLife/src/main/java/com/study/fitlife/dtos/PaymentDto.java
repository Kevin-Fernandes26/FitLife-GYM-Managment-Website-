package com.study.fitlife.dtos;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaymentDto {

    private Long id;
    private Long userId;
    private Long membershipId;

    private Double amount;
    private String paymentMethod;
    private String paymentStatus;
    private String transactionId;

    private LocalDateTime paymentDate;
}