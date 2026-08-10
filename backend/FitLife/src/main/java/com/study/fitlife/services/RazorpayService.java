package com.study.fitlife.services;

import java.time.LocalDate;
import java.time.LocalDateTime;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.Utils;
import com.study.fitlife.dtos.RazorpayOrderResponse;
import com.study.fitlife.dtos.VerifyRazorpayPaymentRequest;
import com.study.fitlife.entities.Membership;
import com.study.fitlife.entities.Payment;
import com.study.fitlife.entities.Subscription;
import com.study.fitlife.entities.User;
import com.study.fitlife.repositories.MembershipRepository;
import com.study.fitlife.repositories.PaymentRepository;
import com.study.fitlife.repositories.SubscriptionRepository;
import com.study.fitlife.repositories.UserRepository;

@Service
public class RazorpayService {

    @Value("${razorpay.key.id}")
    private String keyId;

    @Value("${razorpay.key.secret}")
    private String keySecret;

    private final MembershipRepository membershipRepository;
    private final UserRepository userRepository;
    private final PaymentRepository paymentRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final EmailService emailService;

    public RazorpayService(
            MembershipRepository membershipRepository,
            UserRepository userRepository,
            PaymentRepository paymentRepository,
            SubscriptionRepository subscriptionRepository,
            EmailService emailService) {

        this.membershipRepository = membershipRepository;
        this.userRepository = userRepository;
        this.paymentRepository = paymentRepository;
        this.subscriptionRepository = subscriptionRepository;
        this.emailService = emailService;
    }

    // ==============================
    // CREATE RAZORPAY ORDER
    // ==============================

    public RazorpayOrderResponse createOrder(
            Long membershipId) {

        try {

            Membership membership =
                    membershipRepository.findById(membershipId)
                            .orElseThrow(() ->
                                    new RuntimeException(
                                            "Membership not found"));

            // Razorpay expects amount in paise.
            long amountInPaise =
                    Math.round(membership.getPrice() * 100);

            RazorpayClient razorpayClient =
                    new RazorpayClient(
                            keyId,
                            keySecret
                    );

            JSONObject orderRequest =
                    new JSONObject();

            orderRequest.put(
                    "amount",
                    amountInPaise
            );

            orderRequest.put(
                    "currency",
                    "INR"
            );

            orderRequest.put(
                    "receipt",
                    "fitlife_" + System.currentTimeMillis()
            );

            Order order =
                    razorpayClient.orders.create(
                            orderRequest
                    );

            return new RazorpayOrderResponse(
                    order.get("id"),
                    keyId,
                    amountInPaise,
                    "INR"
            );

        } catch (Exception e) {

            throw new RuntimeException(
                    "Unable to create Razorpay order: "
                            + e.getMessage(),
                    e
            );
        }
    }

    // ==============================
    // VERIFY PAYMENT
    // ==============================

    public String verifyPayment(
            VerifyRazorpayPaymentRequest request) {

        try {

            // Find user
            User user =
                    userRepository.findById(
                            request.getUserId()
                    ).orElseThrow(() ->
                            new RuntimeException(
                                    "User not found"));

            // Find membership
            Membership membership =
                    membershipRepository.findById(
                            request.getMembershipId()
                    ).orElseThrow(() ->
                            new RuntimeException(
                                    "Membership not found"));

            // Prepare signature verification data
            JSONObject options =
                    new JSONObject();

            options.put(
                    "razorpay_order_id",
                    request.getRazorpayOrderId()
            );

            options.put(
                    "razorpay_payment_id",
                    request.getRazorpayPaymentId()
            );

            options.put(
                    "razorpay_signature",
                    request.getRazorpaySignature()
            );

            // Verify Razorpay signature
            boolean verified =
                    Utils.verifyPaymentSignature(
                            options,
                            keySecret
                    );

            if (!verified) {

                throw new RuntimeException(
                        "Payment verification failed");
            }

            // ==============================
            // SAVE PAYMENT
            // ==============================

            Payment payment = new Payment();

            payment.setUser(user);
            payment.setMembership(membership);

            // IMPORTANT:
            // Get price from database, not frontend.
            payment.setAmount(
                    membership.getPrice()
            );

            payment.setPaymentMethod(
                    "RAZORPAY"
            );

            payment.setPaymentStatus(
                    "SUCCESS"
            );

            payment.setTransactionId(
                    request.getRazorpayPaymentId()
            );

            payment.setPaymentDate(
                    LocalDateTime.now()
            );

            paymentRepository.save(payment);

            // ==============================
            // CREATE SUBSCRIPTION
            // ==============================

            Subscription subscription =
                    new Subscription();

            subscription.setUser(user);
            subscription.setMembership(membership);

            LocalDate startDate =
                    LocalDate.now();

            LocalDate endDate =
                    startDate.plusDays(
                            membership.getDurationInDays()
                    );

            subscription.setStartDate(
                    startDate
            );

            subscription.setEndDate(
                    endDate
            );

            subscription.setActive(true);

            subscriptionRepository.save(
                    subscription
            );

            // Send membership purchase email
            emailService.sendMembershipPurchaseEmail(
                    user.getEmail(),
                    user.getFirstName(),
                    membership.getMembershipName()
            );

            return "Payment verified and subscription activated successfully.";

        } catch (Exception e) {

            throw new RuntimeException(
                    "Payment verification failed: "
                            + e.getMessage(),
                    e
            );
        }
    }
}