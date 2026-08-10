import React,{useEffect,useState}from"react";import{Link,useNavigate}from"react-router-dom";


import {
    getAllUsers,
    getAvailableWorkoutsForTrainer,
    getAllTrainers
} from "../../api";
import TrainerLeaveWidget from"./TrainerLeaveWidget";


import"../styles/Trainerpage.css";
export default function Trainerpage(){
    
    
    
    const nav=useNavigate(),[tab,setTab]=useState("today"),[members,setMembers]=useState([]),[plans,setPlans]=useState([]),[loading,setLoading]=useState(false);
    
    
    const sync = async () => {
    setLoading(true);

    try {
        const [usersResponse, trainersResponse] =
            await Promise.all([
                getAllUsers(),
                getAllTrainers()
            ]);

        setMembers(usersResponse.data || []);

        const currentUserId =
            Number(localStorage.getItem("userId"));

        const currentTrainer =
            (trainersResponse.data || []).find(
                trainer => trainer.user?.id === currentUserId
            );

        if (currentTrainer) {
            const workoutsResponse =
                await getAvailableWorkoutsForTrainer(currentTrainer.id);

            setPlans(workoutsResponse.data || []);
        } else {
            setPlans([]);
        }

    } catch (error) {
        console.error("Failed to load trainer workspace:", error);
        setPlans([]);
    } finally {
        setLoading(false);
    }
};
    
    
    
    useEffect(()=>{sync()},[]);return <main className="coach-page"><div className="coach-wrap"><header className="coach-topbar"><Link to="/" className="coach-logo"><span>F</span> FITLIFE <small>COACH</small></Link><nav><button className={tab==="today"?"coach-tab active":"coach-tab"} onClick={()=>setTab("today")}>Today</button><button className={tab==="programs"?"coach-tab active":"coach-tab"} onClick={()=>setTab("programs")}>Programs</button></nav></header>{tab==="today"?<><section className="coach-hero"><div className="hero-copy"><p>Coach dashboard</p><h1>Ready to lead<br/>a <em>strong week?</em></h1><span>Create each athlete’s weekly Push, Pull, Legs, or custom routine.</span><div className="hero-actions"><button className="coach-gold-button" onClick={()=>nav("/trainer/planner")}>+ Plan a session</button><button className="coach-dark-button" onClick={sync}>{loading?"Syncing...":"Sync workspace"}</button></div></div><div className="coach-week"><p>Workspace snapshot</p><strong>{members.filter(x=>x.role==="USER").length} <span>athletes</span></strong><small>{plans.length} workout plans available</small></div></section><TrainerLeaveWidget/></>:<section className="coach-card roster-card"><div className="card-title"><div><p>Workout library</p><h2>Available programs</h2></div></div><div className="coach-programs">{plans.map(p=><article className="program-card" key={p.id}><div className="program-content"><span className="program-level">{p.difficulty}</span><h3>{p.workoutName}</h3><p>{p.description}</p><div><span>{p.muscleGroup} · {p.duration} min</span><strong>Use in weekly plan</strong></div><button className="coach-plain-button" onClick={()=>nav("/trainer/planner")}>Plan for an athlete →</button></div></article>)}</div></section>}</div></main>}
