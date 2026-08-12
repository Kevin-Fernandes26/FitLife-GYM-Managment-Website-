import React, { useEffect, useState } from "react";
import { getAllTrainers, getTrainerRequests, updateTrainerRequest } from "../../api";
import "../styles/TrainerRequest.css";

export default function TrainerRequests() {
  const [requests, setRequests] = useState([]);
  const [note, setNote] = useState("");

  const load = async () => {
    const trainers = (await getAllTrainers()).data || [];
    const trainer = trainers.find((item) => item.user?.id === Number(localStorage.getItem("userId")));
    if (trainer) setRequests((await getTrainerRequests(trainer.id)).data || []);
  };

  useEffect(() => { load(); }, []);

  const act = async (request, status) => {
    await updateTrainerRequest(request.id, { ...request, status });
    setNote(`Request ${status.toLowerCase()}.`);
    load();
  };

  return <main className="tr-page"><div className="tr-wrap"><header><p>Trainer workspace</p><h1>Hire requests</h1><span>Review requests from members who want you as their guide.</span></header>{note && <div className="tr-note">{note}</div>}<section className="request-list">{requests.map((request) => { const member = request.user; return <article key={request.id}><b>{member?.firstName?.[0]}{member?.lastName?.[0]}</b><div><h2>{member ? `${member.firstName} ${member.lastName}` : `Member #${request.userId}`}</h2><p>{member?.goal || "Fitness goal not set"} · {member?.fitnessLevel || "New"}</p></div><span className={request.status.toLowerCase()}>{request.status}</span>{request.status === "PENDING" && <footer><button onClick={() => act(request, "ACCEPTED")}>Accept</button><button className="decline" onClick={() => act(request, "DECLINED")}>Decline</button></footer>}</article>; })}{!requests.length && <p>No trainer requests yet.</p>}</section></div></main>;
}
