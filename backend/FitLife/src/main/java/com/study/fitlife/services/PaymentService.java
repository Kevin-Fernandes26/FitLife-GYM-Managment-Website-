package com.study.fitlife.services;

import java.util.List;

import com.study.fitlife.dtos.PaymentDto;

public interface PaymentService {

    PaymentDto createPayment(PaymentDto paymentDto);

    List<PaymentDto> getAllPayments();

    PaymentDto getPaymentById(Long id);

    List<PaymentDto> getPaymentsByUser(Long userId);
}