package com.study.fitlife.services.impl;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.study.fitlife.dtos.PaymentDto;
import com.study.fitlife.entities.Membership;
import com.study.fitlife.entities.Payment;
import com.study.fitlife.entities.User;
import com.study.fitlife.repositories.MembershipRepository;
import com.study.fitlife.repositories.PaymentRepository;
import com.study.fitlife.repositories.UserRepository;
import com.study.fitlife.services.PaymentService;

@Service
public class PaymentServiceImpl implements PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MembershipRepository membershipRepository;

    @Override
    public PaymentDto createPayment(PaymentDto dto) {

        User user = userRepository.findById(dto.getUserId())
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Membership membership =
                membershipRepository.findById(dto.getMembershipId())
                        .orElseThrow(() ->
                                new RuntimeException("Membership not found"));

        Payment payment = new Payment();

        payment.setUser(user);
        payment.setMembership(membership);

        // Use membership price rather than trusting the client.
        payment.setAmount(membership.getPrice());

        payment.setPaymentMethod(dto.getPaymentMethod());
        payment.setPaymentStatus(
                dto.getPaymentStatus() != null
                        ? dto.getPaymentStatus()
                        : "SUCCESS"
        );

        payment.setTransactionId(dto.getTransactionId());

        payment.setPaymentDate(
                dto.getPaymentDate() != null
                        ? dto.getPaymentDate()
                        : LocalDateTime.now()
        );

        return convertToDto(paymentRepository.save(payment));
    }

    @Override
    public List<PaymentDto> getAllPayments() {

        return paymentRepository.findAll()
                .stream()
                .map(this::convertToDto)
                .toList();
    }

    @Override
    public PaymentDto getPaymentById(Long id) {

        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Payment not found"));

        return convertToDto(payment);
    }

    @Override
    public List<PaymentDto> getPaymentsByUser(Long userId) {

        return paymentRepository.findByUserId(userId)
                .stream()
                .map(this::convertToDto)
                .toList();
    }

    private PaymentDto convertToDto(Payment payment) {

        return new PaymentDto(
                payment.getId(),
                payment.getUser().getId(),
                payment.getMembership().getId(),
                payment.getAmount(),
                payment.getPaymentMethod(),
                payment.getPaymentStatus(),
                payment.getTransactionId(),
                payment.getPaymentDate()
        );
    }
}