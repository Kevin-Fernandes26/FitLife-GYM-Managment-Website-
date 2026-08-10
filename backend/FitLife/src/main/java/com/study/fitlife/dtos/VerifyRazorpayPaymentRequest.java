package com.study.fitlife.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class VerifyRazorpayPaymentRequest {

    private Long userId;

    private Long membershipId;

    private String razorpayOrderId;

    private String razorpayPaymentId;

    private String razorpaySignature;
}