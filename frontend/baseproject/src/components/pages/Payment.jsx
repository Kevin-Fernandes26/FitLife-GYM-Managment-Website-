import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  createRazorpayOrder,
  verifyRazorpayPayment
} from "../../api";

function Payment() {

  const location = useLocation();
  const navigate = useNavigate();

  const membership = location.state?.membership;

  const [loading, setLoading] = useState(false);

  if (!membership) {

    return (
      <div className="container mt-5">

        <div className="card p-4">

          <h3>No membership selected.</h3>

          <button
            className="btn btn-warning mt-3"
            onClick={() => navigate("/subscriptions")}
          >
            Back to Memberships
          </button>

        </div>

      </div>
    );
  }

  const payNow = async () => {

    try {

      setLoading(true);

      const userId =
        Number(localStorage.getItem("userId"));

      // ==============================
      // CREATE RAZORPAY ORDER
      // ==============================

      const orderResponse =
        await createRazorpayOrder({
          userId: userId,
          membershipId: membership.id
        });

      const order =
        orderResponse.data;

      // ==============================
      // OPEN RAZORPAY CHECKOUT
      // ==============================

      const options = {

        key: order.keyId,

        amount: order.amount,

        currency: order.currency,

        name: "FitLife",

        description:
          membership.membershipName,

        order_id:
          order.orderId,

        handler: async function (response) {

          try {

            // ==============================
            // VERIFY PAYMENT
            // ==============================

            const verifyResponse =
              await verifyRazorpayPayment({

                userId: userId,

                membershipId:
                  membership.id,

                razorpayOrderId:
                  response.razorpay_order_id,

                razorpayPaymentId:
                  response.razorpay_payment_id,

                razorpaySignature:
                  response.razorpay_signature
              });

            alert(
              "🎉 Payment Successful!\n\n" +
              "Your membership has been activated."
            );
            window.dispatchEvent(new Event("fitlife-membership-changed"));

            navigate("/dashboard");

          } catch (error) {

            console.error(
              "Payment verification error:",
              error
            );

            alert(
              "Payment was completed, but verification failed. Please contact FitLife support."
            );

          } finally {

            setLoading(false);

          }
        },

        prefill: {

          name:
            localStorage.getItem("firstName") || "",

          email:
            ""
        },

        theme: {

          color: "#ffc107"

        }
      };

      const razorpay =
        new window.Razorpay(options);

      razorpay.on(
        "payment.failed",
        function (response) {

          console.error(
            "Razorpay payment failed:",
            response.error
          );

          alert(
            "Payment failed. Please try again."
          );

          setLoading(false);
        }
      );

      razorpay.open();

    } catch (error) {

      console.error(
        "Unable to create Razorpay order:",
        error
      );

      alert(
        "Unable to start payment. Please try again."
      );

      setLoading(false);
    }
  };

  return (

    <div className="container mt-5">

      <div className="card p-4">

        <h2>Payment</h2>

        <hr />

        <h4>
          {membership.membershipName}
        </h4>

        <h3>
          ₹ {membership.price}
        </h3>

        <p>
          {membership.description}
        </p>

        <button
          className="btn btn-warning"
          onClick={payNow}
          disabled={loading}
        >

          {loading
            ? "Processing..."
            : "Pay Now"}

        </button>

      </div>

    </div>
  );
}

export default Payment;
