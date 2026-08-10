import React,{useEffect,useMemo,useState}from"react";
import{getAllTrainers,getTrainerLeaves,updateTrainerLeave}from"../../api";

export default function AdminLeavePanel(){
  const[l,setL]=useState([]),[t,setT]=useState([]),[note,setN]=useState("");
  const load=async()=>{const r=await Promise.all([getTrainerLeaves(),getAllTrainers()]);setL(r[0].data||[]);setT(r[1].data||[])};
  useEffect(()=>{load()},[]);
  const names=useMemo(()=>new Map(t.map(x=>[x.id,`${x.user?.firstName||""} ${x.user?.lastName||""}`.trim()])),[t]);
  const act=async(x,status)=>{await updateTrainerLeave(x.id,{...x,status});setN(`Leave request ${status.toLowerCase()}.`);load()};
  const pending=l.filter(x=>x.status==="PENDING");
  const now=new Date();
  const today=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
  const holidays=l.filter(x=>x.status==="APPROVED"&&x.leaveDate>=today).sort((a,b)=>a.leaveDate.localeCompare(b.leaveDate));
  const formatDate=date=>date?new Intl.DateTimeFormat(undefined,{day:"numeric",month:"short",year:"numeric"}).format(new Date(`${date}T00:00:00`)):"—";

  return <>
    <section className="admin-section" style={{marginTop:"22px"}}>
      <div className="section-header"><div><span className="section-eyebrow">Trainer availability</span><h2>Leave requests</h2><p>Approve or decline trainer leave and holiday dates.</p></div></div>
      {note&&<p style={{color:"#7be2a5",fontSize:"12px"}}>{note}</p>}
      {pending.length?<div className="member-table-wrapper"><table className="member-table"><thead><tr><th>Trainer</th><th>Leave date</th><th>Reason</th><th>Action</th></tr></thead><tbody>{pending.map(x=><tr key={x.id}><td>{names.get(x.trainerId)||`Trainer #${x.trainerId}`}</td><td>{x.leaveDate}</td><td>{x.reason}</td><td><div className="card-actions"><button className="admin-btn primary" onClick={()=>act(x,"APPROVED")}>Approve</button><button className="admin-btn danger" onClick={()=>act(x,"DECLINED")}>Decline</button></div></td></tr>)}</tbody></table></div>:<p className="admin-empty">No pending trainer leave requests.</p>}
    </section>

    <section className="admin-section" style={{marginTop:"22px"}}>
      <div className="section-header"><div><span className="section-eyebrow">Trainer availability</span><h2>Trainer Holidays</h2><p>View trainers who are currently on holiday or have upcoming approved holidays.</p></div></div>
      {holidays.length?<div className="member-table-wrapper"><table className="member-table"><thead><tr><th>Trainer</th><th>Holiday dates</th><th>Status</th><th>Reason</th></tr></thead><tbody>{holidays.map(x=><tr key={x.id}><td>{names.get(x.trainerId)||`Trainer #${x.trainerId}`}</td><td>{formatDate(x.leaveDate)} → {formatDate(x.leaveDate)}</td><td><span className="status active">Approved</span></td><td>{x.reason||"—"}</td></tr>)}</tbody></table></div>:<p className="admin-empty">No upcoming trainer holidays.</p>}
    </section>
  </>;
}
