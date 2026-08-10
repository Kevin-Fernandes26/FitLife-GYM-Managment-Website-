import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Subscription.css";
import { getAllMemberships, getSubscriptionsByUser } from "../../api";

function Subscriptions() {

  const [memberships, setMemberships] = useState([]);
  const [activeSubscription, setActiveSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadMemberships();
  }, []);

  const loadMemberships = async () => {
    try {
      const response = await getAllMemberships();
      const plans = response.data || [];
      setMemberships(plans);
      const userId = localStorage.getItem("userId");
      if (userId) {
        const subscriptions = await getSubscriptionsByUser(userId);
        const today = new Date();
        const active = (subscriptions.data || []).find((subscription) => subscription.active !== false && new Date(`${subscription.endDate}T23:59:59`) >= today);
        if (active) setActiveSubscription({ ...active, plan: plans.find((plan) => plan.id === active.membershipId) });
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const buyMembership = (membership) => {
    navigate("/payment", {
      state: {
        membership,
      },
    });
  };

  if (loading) return <section className="subscription-section"><div className="container text-center text-white pt-5">Loading membership...</div></section>;

  if (activeSubscription) {
    const plan = activeSubscription.plan || {};
    return (
      <section className="subscription-section">
        <div className="container active-membership-wrap">
          <div className="active-membership-card">
            <div>
              <p className="active-membership-label">Your active membership</p>
              <h1>{activeSubscription.membershipName}</h1>
              <p className="active-membership-copy">You’re all set to keep training. Your FitLife benefits are active.</p>
              <div className="active-membership-features">
                {plan.gymAccess && <span>✓ Gym access</span>}
                {plan.trainerSupport && <span>✓ Trainer support</span>}
                {plan.dietPlan && <span>✓ Diet plan</span>}
              </div>
            </div>
            <div className="membership-expiry">
              <span>Membership ends</span>
              <strong>{new Date(`${activeSubscription.endDate}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</strong>
              <small>Started {new Date(`${activeSubscription.startDate}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</small>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="subscription-section">

      <div className="container">

        <div className="subscription-heading">

          <h1>Choose Your Membership</h1>

          <p>
            Select the perfect membership plan and unlock your fitness journey.
          </p>

        </div>

        <div className="row g-4">

          {memberships.map((plan) => (

            <div className="col-lg-4 col-md-6" key={plan.id}>

              <div className="membership-card">

                <img
                  src={plan.imageUrl}
                  alt={plan.membershipName}
                  className="membership-image"
                />

                <h3>{plan.membershipName}</h3>

                <h2>
                  ₹{plan.price}
                </h2>

                <p className="duration">
                  {plan.durationInDays} Days
                </p>

                <p className="description">
                  {plan.description}
                </p>

                <div className="features">

                  {plan.gymAccess &&
                    <p>✔ Gym Access</p>
                  }

                  {plan.trainerSupport &&
                    <p>✔ Personal Trainer</p>
                  }

                  {plan.dietPlan &&
                    <p>✔ Diet Plan</p>
                  }

                </div>

                <button
                  className="btn btn-warning w-100 mt-3"
                  onClick={() => buyMembership(plan)}
                >
                  Buy Now
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );

}

export default Subscriptions;
