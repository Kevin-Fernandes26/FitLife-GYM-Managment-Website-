package com.study.fitlife.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.study.fitlife.dtos.CreateRazorpayOrderRequest;
import com.study.fitlife.dtos.RazorpayOrderResponse;
import com.study.fitlife.dtos.VerifyRazorpayPaymentRequest;
import com.study.fitlife.services.RazorpayService;

@RestController
@RequestMapping("/api/razorpay")
public class RazorpayController {

    @Autowired
    private RazorpayService razorpayService;

    // ==============================
    // CREATE ORDER
    // ==============================

    @PostMapping("/create-order")
    public ResponseEntity<RazorpayOrderResponse> createOrder(
            @RequestBody CreateRazorpayOrderRequest request) {

        RazorpayOrderResponse response =
                razorpayService.createOrder(
                        request.getMembershipId()
                );

        return ResponseEntity.ok(response);
    }

    // ==============================
    // VERIFY PAYMENT
    // ==============================

    @PostMapping("/verify")
    public ResponseEntity<String> verifyPayment(
            @RequestBody VerifyRazorpayPaymentRequest request) {

        String response =
                razorpayService.verifyPayment(request);

        return ResponseEntity.ok(response);
    }
}