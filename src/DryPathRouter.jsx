import { useState } from 'react';
import { Route, Bike, Navigation, ArrowLeftRight, ShieldCheck, AlertTriangle } from 'lucide-react';
import { demoWaypoints, simulateRoute } from './jabalpurData';
export default function DryPathRouter({hi,risk,showRoute}) {
  const [start,setStart]=useState('garha'),[end,setEnd]=useState('station');
  const [mode,setMode]=useState('2W'),[searched,setSearched]=useState(false);
  const route=start!==end?simulateRoute(start,end,risk):null;
  return <section className="panel module-card route-card"><div className="module-icon"><Route size={24}/></div><h2>{hi?'दो-पहिया सूखा मार्ग':'Two-wheeler dry-path router'}</h2><p>{hi?'अभ्यास के लिए जलभराव वाले रास्तों की तुलना करें।':'Compare sample road segments against the current flood scenario.'}</p>
    <div className="segmented vehicle" aria-label="Vehicle">{['2W','Auto'].map(type=><button key={type} aria-pressed={mode===type} onClick={()=>setMode(type)}><Bike size={15}/>{type}</button>)}</div>
    <form onSubmit={event=>{event.preventDefault();setSearched(true)}}>
      <div className="route-inputs"><label>{hi?'प्रस्थान':'Starting point'}<select value={start} onChange={e=>{setStart(e.target.value);setSearched(false)}}>{Object.entries(demoWaypoints).map(([id,stop])=><option key={id} value={id}>{stop.name}</option>)}</select></label>
      <button type="button" className="icon-btn" aria-label="Swap departure and arrival" onClick={()=>{setStart(end);setEnd(start);setSearched(false)}}><ArrowLeftRight size={16}/></button>
      <label>{hi?'गंतव्य':'Destination'}<select value={end} onChange={e=>{setEnd(e.target.value);setSearched(false)}}>{Object.entries(demoWaypoints).map(([id,stop])=><option key={id} value={id}>{stop.name}</option>)}</select></label></div>
      <button className="btn btn-primary" type="submit"><Navigation size={16}/>{hi?'मार्ग की गणना करें':'Calculate demo route'}</button>
    </form>
    {searched&&(route?<div className="route-result"><ShieldCheck size={24}/><div><h3>{route.bypass?(hi?'ऊँचा वैकल्पिक मार्ग':'Elevated bypass'):(hi?'सीधा अभ्यास मार्ग':'Direct demo route')}</h3><p>{route.distance} km · ~{Math.ceil(Number(route.distance)*(mode==='Auto'?4:3))} min · {mode}</p></div><button className="btn btn-outline" onClick={()=>showRoute({start,end,...route})}>{hi?'रडार पर देखें':'Show on radar'}</button></div>:<p className="warning-text" role="alert">{hi?'अलग प्रस्थान और गंतव्य चुनें।':'Choose two different locations.'}</p>)}
    <p className="fine-print"><AlertTriangle size={15}/>{hi?'यह अभ्यास मार्ग है। वास्तविक यात्रा के लिए इसका उपयोग न करें।':'Scenario routes use a sample road network and are for demonstration only.'}</p>
  </section>;
}
