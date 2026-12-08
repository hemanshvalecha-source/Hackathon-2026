import { useEffect, useId, useState } from 'react';
import { ClipboardCheck, Clock3, CircleCheck, Eye, ChevronDown } from 'lucide-react';
import { useReportPhoto } from './reportPhotos';
const cases=[
  {id:'madan',ward:'Madan Mahal',task:'Underpass drain clearance',status:'In progress',time:'18 h'},
  {id:'wright',ward:'Wright Town',task:'Storm inlet desilting',status:'Resolved',time:'6 h'},
  {id:'gwari',ward:'Gwarighat',task:'Riverside watch and barricades',status:'Monitoring',time:'22 h'}
];
function DrainDrawing({clear}) {
  return <svg viewBox="0 0 500 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id={clear?'sky-clear':'sky-muddy'} x2="0" y2="1"><stop stopColor="#1d404a"/><stop offset="1" stopColor="#14252f"/></linearGradient></defs><rect width="500" height="200" fill={'url(#sky-'+(clear?'clear':'muddy')+')'}/><path d="M0 93 105 70 207 83 287 69 371 75 500 53V200H0Z" fill="#566567"/><path d="m0 143 145-19 73-34 74-4 28 38 180 12v64H0Z" fill={clear?'#26494e':'#665143'}/><path d="m122 200 101-111 68-3 90 114z" fill="#28363a" stroke="#77878a" strokeWidth="2"/>{[0,1,2,3,4,5,6].map(i=><path key={i} d={'M'+(145+i*31)+' 200 L'+(227+i*9)+' 91'} stroke="#9fafb2" opacity=".66" strokeWidth="4"/>)}{clear?<path d="M0 154q40-8 80 0t80 0m168-4q48-6 92 0t80 0" stroke="#59cbd0" fill="none" opacity=".75"/>:<g fill="#a68255"><path d="M0 163q100-34 187-26t148-4 165 37v30H0z"/>{[0,1,2,3,4].map(i=><rect key={i} x={119+i*52} y={150+(i%2)*23} width="20" height="6" rx="3" transform={'rotate('+i*4+' '+(119+i*52)+' 154)'} fill="#c2a263"/>)}</g>}</svg>;
}
function countdown(deadline,time) {
  const seconds=Math.max(0,Math.ceil((deadline-time)/1000));
  return [Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(value=>String(value).padStart(2,'0')).join(':');
}
export default function AccountabilityProofBoard({hi,dispatches,inspect,reports,resolved,markCovered,dispatch}) {
  const [activeId,setActive]=useState(cases[0].id),[curtain,setCurtain]=useState(52),[time,setTime]=useState(Date.now());
  const inputId=useId();
  useEffect(()=>{const timer=setInterval(()=>setTime(Date.now()),1000);return ()=>clearInterval(timer)},[]);
  const queue=[...reports.slice().reverse().map(report=>({...report,ward:report.ward||report.location,task:report.hazardLabel||report.description,status:hi?'रिपोर्ट दर्ज':'Report filed'})),...cases];
  const active=queue.find(item=>item.id===activeId)??queue[0];
  const photo=useReportPhoto(active.photoId);
  return <div className="board-grid"><section className="panel module-card"><div className="module-icon"><ClipboardCheck size={24}/></div><h2>{hi?'वार्ड जवाबदेही':'Zero-border SLA board'}</h2><p>{hi?'अभ्यास कार्यों की स्थिति और समय सीमा देखें।':'Track ward work, simulated deadlines, and completion evidence.'}</p>
    <div className="cases">{queue.map(item=>{
      const covered=Boolean(resolved[item.id]);
      const closed=covered||item.status==='Resolved';
      return <button key={item.id} className={active.id===item.id?'case selected':'case'} onClick={()=>{setActive(item.id);setCurtain(52)}} aria-pressed={active.id===item.id}><div><strong>{item.ward}</strong><small>{item.task}</small></div><div><span className={'case-status '+(closed?'resolved':'')}>{closed?<CircleCheck size={13}/>:<Clock3 size={13}/>} {covered?'Drain covered':dispatches[item.id]?'Pump assigned':item.status}</span><small className="mono">{item.deadline?countdown(item.deadline,resolved[item.id]??time):item.time}</small></div><ChevronDown size={16}/></button>
    })}</div>
  </section><section className="panel module-card"><div className="module-icon"><Eye size={24}/></div><h2>{hi?'नाली सफाई की तुलना':'Drain clearance comparison'}</h2><p>{active.ward} · {hi?'अभ्यास चित्र':'Scenario illustration'}</p>
    <div className="proof-picture"><DrainDrawing clear/><div className="proof-before" style={{clipPath:'inset(0 '+(100-curtain)+'% 0 0)'}}><DrainDrawing clear={false}/></div><span>{hi?'पहले':'Before'}</span><span>{hi?'बाद में':'After'}</span><i style={{left:curtain+'%'}}/><input id={inputId} type="range" min="0" max="100" value={curtain} onChange={event=>setCurtain(Number(event.target.value))}/></div>
    <label className="slider-label" htmlFor={inputId}>{hi?'पहले और बाद की तुलना':'Drag to compare before and after'}</label>
    {photo&&<figure className="board-photo"><img src={photo} alt="Photo attached to the practice report"/><figcaption>{active.samplePhoto?'Reference photo · Matthew Larsen / Unsplash':'Photo attached to this practice report'}</figcaption></figure>}
    <div className="module-actions"><button className="btn btn-outline" onClick={()=>inspect(active.id)}>{hi?'रडार पर देखें':'Inspect on radar'}</button>
    {active.type!=='wire'&&<button className="btn btn-outline" disabled={Boolean(dispatches[active.id])||Boolean(resolved[active.id])} onClick={()=>dispatch(active.id)}>{hi?'पंप भेजें':'Deploy suction pump'}</button>}
    {(active.type==='drain'||active.id==='madan'||active.id==='wright')&&<button className="btn btn-primary" disabled={Boolean(resolved[active.id])||active.status==='Resolved'} onClick={()=>markCovered(active.id)}>{resolved[active.id]?'Drain covered':hi?'नाली ढकी गई':'Mark drain covered'}</button>}</div>
  </section></div>;
}
