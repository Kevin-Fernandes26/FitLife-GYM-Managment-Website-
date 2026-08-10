import React from "react";
import { Link } from "react-router-dom";
import "../styles/Features.css";

const features = [
  { number: "01", title: "Workout plans that fit you", text: "Follow a clear routine, see each exercise, and mark it complete as you train.", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80" },
  { number: "02", title: "Progress you can feel", text: "Keep your workouts, daily water, calories, and consistency in one simple dashboard.", image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=900&q=80" },
  { number: "03", title: "Guidance from real trainers", text: "Find the trainer that matches your goal and build a plan that works around your week.", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80" },
  { number: "04", title: "Memberships without confusion", text: "Choose the level of support you need and keep your membership details in one place.", image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80" },
];

export default function Features() {
  const loggedIn = !!localStorage.getItem("token");
  return (
    <main className="fit-features-page">
      <section className="features-intro">
        <div>
          <p className="eyebrow">THE FITLIFE EXPERIENCE</p>
          <h1>Everything you need to <em>keep moving.</em></h1>
          <p className="intro-copy">FitLife turns your fitness plan into simple daily actions—train, track, recover, and make progress you can actually see.</p>
          <Link className="feature-primary" to={loggedIn ? "/dashboard" : "/register"}>{loggedIn ? "Open my dashboard" : "Start your journey"}</Link>
        </div>
        <div className="intro-image"><div className="intro-badge"><b>ONE PLACE</b><span>for every rep</span></div></div>
      </section>
      <section className="feature-promise">
        <p className="eyebrow">TRAIN WITH PURPOSE</p>
        <h2>Your goals are personal.<br /><em>Your fitness tools should be too.</em></h2>
        <p>Designed to make it easier to begin, stay consistent, and grow stronger week after week.</p>
      </section>
      <section className="feature-showcase">
        {features.map((feature, index) => (
          <article className={index % 2 ? "showcase-card reverse" : "showcase-card"} key={feature.title}>
            <div className="showcase-photo" style={{ backgroundImage: "url(" + feature.image + ")" }} />
            <div className="showcase-copy"><span>{feature.number}</span><h3>{feature.title}</h3><p>{feature.text}</p><div className="showcase-line" /></div>
          </article>
        ))}
      </section>
      <section className="features-final">
        <p className="eyebrow">MAKE TODAY COUNT</p>
        <h2>Strong habits start with<br /><em>one good decision.</em></h2>
        <Link className="feature-primary" to={loggedIn ? "/workout" : "/register"}>{loggedIn ? "View workouts" : "Join FitLife"}</Link>
      </section>
    </main>
  );
}
