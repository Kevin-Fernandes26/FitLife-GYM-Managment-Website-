import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

export default function Home() {
  const loggedIn = !!localStorage.getItem("token");
  return (
    <main className="fit-home">
      <section className="fit-hero">
        <div className="fit-hero-content">
          <p>Fitness that fits your life</p>
          <h1>Train smarter.<br /><em>Live stronger.</em></h1>
          <span>FitLife brings workouts, progress tracking, memberships, and expert guidance together in one place.</span>
          <div>
            {loggedIn ? <Link to="/dashboard" className="fit-gold">Go to dashboard</Link> : <><Link to="/register" className="fit-gold">Start your journey</Link><Link to="/login" className="fit-outline">Sign in</Link></>}
          </div>
          <section className="fit-hero-stats">
            <article><b>10k+</b><small>Active members</small></article>
            <article><b>250+</b><small>Workout sessions</small></article>
            <article><b>4.9 ★</b><small>Member rating</small></article>
          </section>
        </div>
      </section>
      <section id="features" className="fit-features">
        <header><p>Everything you need</p><h2>Your fitness, <em>all in one place.</em></h2><span>Simple tools that help you show up, stay consistent, and see the progress you’ve earned.</span></header>
        <div className="fit-feature-grid">
          {[["◷", "Personal workout plans", "Follow programmes that meet you at your current level."], ["◉", "Track your progress", "See completed workouts, calories, water, and weekly consistency."], ["♙", "Expert guidance", "Find a trainer and build a training plan around your goals."], ["◆", "Flexible memberships", "Choose the plan that gives you the support you need."]].map(([icon, title, description]) => <article key={title}><i>{icon}</i><h3>{title}</h3><p>{description}</p></article>)}
        </div>
      </section>
      <section className="fit-split">
        <div className="fit-split-image" />
        <div>
          <p>Built for real progress</p>
          <h2>Small actions.<br /><em>Powerful results.</em></h2>
          <span>Whether you’re lifting for the first time or levelling up your training, FitLife keeps your next step clear.</span>
          <ul><li>Workout plans made for you</li><li>Daily progress and hydration tracking</li><li>Support from trainers when you need it</li></ul>
        </div>
      </section>
      <section className="fit-cta">
        <p>YOUR NEXT REP STARTS HERE</p><h2>Become the strongest<br />version of yourself.</h2>
        <Link to={loggedIn ? "/dashboard" : "/register"} className="fit-gold">{loggedIn ? "Open dashboard" : "Join FitLife today"}</Link>
      </section>
    </main>
  );
}
