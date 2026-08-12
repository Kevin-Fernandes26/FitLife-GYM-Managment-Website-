import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllTrainers, getAvailableWorkoutsForTrainer, getMyTrainerMembers } from "../../api";
import TrainerLeaveWidget from "./TrainerLeaveWidget";
import "../styles/Trainerpage.css";

export default function Trainerpage() {
  const nav = useNavigate();
  const [tab, setTab] = useState("today");
  const [members, setMembers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(false);

  const sync = async () => {
    setLoading(true);
    try {
      const trainers = (await getAllTrainers()).data || [];
      const trainer = trainers.find((item) => item.user?.id === Number(localStorage.getItem("userId")));
      if (!trainer) { setMembers([]); setPlans([]); return; }
      const [memberResponse, workoutResponse] = await Promise.all([
        getMyTrainerMembers(),
        getAvailableWorkoutsForTrainer(trainer.id),
      ]);
      setMembers((memberResponse.data || []).map((item) => item.user).filter(Boolean));
      setPlans(workoutResponse.data || []);
    } catch (error) {
      console.error("Failed to load trainer workspace:", error);
      setMembers([]);
      setPlans([]);
    } finally { setLoading(false); }
  };

  useEffect(() => { sync(); }, []);

  return <main className="coach-page"><div className="coach-wrap"><header className="coach-topbar"><Link to="/" className="coach-logo"><span>F</span> FITLIFE <small>COACH</small></Link><nav><button className={tab === "today" ? "coach-tab active" : "coach-tab"} onClick={() => setTab("today")}>Today</button><button className={tab === "programs" ? "coach-tab active" : "coach-tab"} onClick={() => setTab("programs")}>Programs</button></nav></header>{tab === "today" ? <><section className="coach-hero"><div className="hero-copy"><p>Coach dashboard</p><h1>Ready to lead<br /><em>a strong week?</em></h1><span>Create each athlete’s weekly Push, Pull, Legs, or custom routine.</span><div className="hero-actions"><button className="coach-gold-button" onClick={() => nav("/trainer/planner")}>+ Plan a session</button><button className="coach-dark-button" onClick={sync}>{loading ? "Syncing..." : "Sync workspace"}</button></div></div><div className="coach-week"><p>Workspace snapshot</p><strong>{members.length} <span>athletes</span></strong><small>{plans.length} workout plans available</small></div></section><TrainerLeaveWidget /></> : <section className="coach-card roster-card"><div className="card-title"><div><p>Workout library</p><h2>Available programs</h2></div></div><div className="coach-programs">{plans.map((plan) => <article className="program-card" key={plan.id}><div className="program-content"><span className="program-level">{plan.difficulty}</span><h3>{plan.workoutName}</h3><p>{plan.description}</p><div><span>{plan.muscleGroup} · {plan.duration} min</span><strong>Use in weekly plan</strong></div><button className="coach-plain-button" onClick={() => nav("/trainer/planner")}>Plan for an athlete →</button></div></article>)}</div></section>}</div></main>;
}
