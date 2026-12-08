import { useEffect, useState } from 'react';
import { ArrowUpRight, Camera, Check, CloudRain, Hospital, MapPin, Mic, PhoneCall, ShieldCheck, Wallet, Waves } from 'lucide-react';
import AdvancedJabalpurMap from './AdvancedJabalpurMap';
import DryPathRouter from './DryPathRouter';
import { localState } from './jabalpurData';

const tasks=[
  ['alerts','Save local emergency numbers','आपातकालीन नंबर सहेजें'],
  ['route','Plan a route away from underpasses','अंडरपास से दूर रास्ता चुनें'],
  ['water','Empty containers holding stagnant water','पानी भरे बर्तन खाली करें']
];
const contours=Array.from({length:12},(_,index)=>`M -20 ${230+index*11} C 92 ${210+index*7}, 125 ${76+index*10}, 231 ${91+index*11} S 386 ${54+index*8}, 460 ${4+index*9}`);
function CitizenWeatherGraphic(){
  return <div className="citizen-emblem" aria-hidden="true">
    <svg className="citizen-orbit" viewBox="0 0 240 240" fill="none">
      <circle cx="120" cy="120" r="94" strokeDasharray="2 7"/>
      <circle cx="120" cy="120" r="79" opacity=".34"/>
      <path d="M19 120h202M120 19v202" opacity=".24"/>
      <ellipse className="citizen-ring" cx="120" cy="120" rx="111" ry="48" transform="rotate(-31 120 120)" strokeDasharray="5 7"/>
      <circle cx="196" cy="67" r="4" className="citizen-signal"/>
      <circle cx="37" cy="154" r="3" className="citizen-signal"/>
    </svg>
    <CloudRain className="citizen-cloud" size={82}/><ShieldCheck className="citizen-shield" size={67}/><Waves className="citizen-waves" size={100}/>
  </div>;
}
export default function CitizenHomeView({hi,profile,karma,reports,resolved,mapProps,openReport,risk,showRoute,inspect,go,pins}) {
  const [done,setDone]=useState(()=>localState('varshakavach-family-checklist',[]));
  useEffect(()=>{try{localStorage.setItem('varshakavach-family-checklist',JSON.stringify(done))}catch{}},[done]);
  return <>
    <section className="citizen-hero">
      <svg className="citizen-contours" viewBox="0 0 440 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none">{contours.map(path=><path key={path} d={path}/>)}</svg>
      <div><span className="citizen-kicker"><MapPin size={15}/> {profile?.details||'Jabalpur'} · {hi?'मानसून सुरक्षा':'Monsoon safety'}</span><h1>{hi?'अपने मोहल्ले को सुरक्षित रखें।':'Apne Mohalle Ko Surakshit Rakhein.'}</h1><p>{hi?'खुली नाली या जलभराव की रिपोर्ट कुछ ही सेकंड में करें।':'Spot an open drain or waterlogged street? File a report in seconds.'}</p><div className="hero-actions"><button className="btn btn-primary" onClick={()=>openReport(false)}><Camera size={18}/>{hi?'खतरे की रिपोर्ट करें':'File Hazard Report'}</button><button className="btn btn-outline" onClick={()=>openReport(true)}><Mic size={18}/>{hi?'बोलकर बताएं':'Bolkar Batayein'}</button></div></div>
      <CitizenWeatherGraphic/>
    </section>
    <div className="citizen-quick"><button className="panel" onClick={()=>go('radar','shelter')}><ShieldCheck size={22}/><span>{hi?'राहत शिविर':'Find a relief shelter'}</span><ArrowUpRight size={15}/></button><button className="panel" onClick={()=>go('radar','hospital')}><Hospital size={22}/><span>{hi?'अस्पताल और स्कूल':'School & hospital zones'}</span><ArrowUpRight size={15}/></button><button className="panel" onClick={()=>openReport(false,'stagnant')}><Waves size={22}/><span>{hi?'ठहरे पानी की रिपोर्ट':'Report stagnant water'}</span><ArrowUpRight size={15}/></button></div>
    <div className="citizen-grid"><div className="citizen-column"><AdvancedJabalpurMap {...mapProps} compact/><DryPathRouter {...{hi,risk,showRoute}}/></div>
    <div className="citizen-column">
      <section className="panel module-card citizen-wallet"><div className="module-icon"><Wallet size={22}/></div><h2>{hi?'मेरा कर्म वॉलेट':'My Civic Karma'}</h2><strong>{karma.toLocaleString()} <small>pts</small></strong><p>{karma>=850?(hi?'डेमो सिटी बस पास लक्ष्य पूरा!':'Demo city bus pass goal reached.'):(hi?'डेमो सिटी बस पास लक्ष्य · 850 अंक':'Demo city bus pass goal · 850 points')}</p><progress value={Math.min(850,karma)} max="850" aria-label="Civic Karma goal"/></section>
      <section className="panel module-card citizen-section" id="citizen-reports" tabIndex={-1} aria-labelledby="citizen-reports-heading"><h2 id="citizen-reports-heading">{hi?'मेरी रिपोर्ट':'My filed reports'}</h2>{reports.length?<div className="personal-reports">{reports.map(item=><button key={item.id} className="asset" onClick={()=>inspect(item.id)}><MapPin size={17}/><div><strong>{item.hazardLabel||item.location}</strong><small>{item.ward||item.location}</small></div><span>{resolved[item.id]||item.resolved?'Resolved':hi?'सहेजी गई':'Filed'}</span><ArrowUpRight size={14}/></button>)}</div>:<p>{hi?'अभी कोई रिपोर्ट नहीं है।':'Your saved reports will appear here.'}</p>}</section>
      <section className="panel module-card"><h2>{hi?'पास के राहत शिविर':'Shelter directory'}</h2>{pins.filter(item=>item.type==='shelter').map(item=><button key={item.id} className="asset" onClick={()=>inspect(item.id)}><ShieldCheck size={17}/><strong>{hi?item.hi:item.name}</strong><ArrowUpRight size={14}/></button>)}</section>
      <section className="panel module-card citizen-section" id="citizen-safety" tabIndex={-1} aria-labelledby="citizen-safety-heading"><h2 id="citizen-safety-heading">{hi?'परिवार सुरक्षा सूची':'Family monsoon checklist'}</h2><div className="checklist">{tasks.map(([id,en,hindi])=><label key={id}><input type="checkbox" checked={done.includes(id)} onChange={event=>setDone(old=>event.target.checked?[...old,id]:old.filter(key=>key!==id))}/><span>{hi?hindi:en}</span>{done.includes(id)&&<Check size={15}/>}</label>)}</div><div className="module-actions"><a className="btn btn-primary" href="tel:108"><PhoneCall size={14}/>108 {hi?'एम्बुलेंस':'Ambulance'}</a><a className="btn btn-outline" href="https://jabalpur.nic.in/en/helpline/" target="_blank" rel="noreferrer">{hi?'जिला हेल्पलाइन':'District helplines'} <ArrowUpRight size={12}/></a></div></section>
    </div></div>
  </>;
}
