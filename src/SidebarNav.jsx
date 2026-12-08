import { LayoutGrid, Map, CloudRain, Route, ClipboardCheck, Truck, Shield, ShieldCheck, Waves, Mic, X, ChevronRight, Wallet } from 'lucide-react';
import { modules } from './jabalpurData';
const icons = [LayoutGrid,Map,CloudRain,Route,ClipboardCheck,Truck];
const citizenLinks = [
  ['overview','My Neighborhood','मेरा मोहल्ला',LayoutGrid],
  ['radar','Neighborhood Radar','मोहल्ला रडार',Map],
  ['router','Dry-Path Router','सूखा मार्ग खोजें',Route],
  ['reports','My Filed Reports','मेरी रिपोर्ट',ClipboardCheck],
  ['safety','Family Safety','परिवार सुरक्षा',ShieldCheck]
];
export function Brand() {
  return <div className="brand"><div className="brand-mark"><Shield size={25}/><Waves size={13}/></div><div><strong>Varsha<span>Kavach</span></strong><small>JABALPUR MONSOON OS</small></div></div>;
}
export default function SidebarNav({view,go,hi,karma,showReport,open,close,citizen,citizenSection,navigateCitizen}) {
  const links=citizen?citizenLinks:modules.map(([id,en,hindi],index)=>[id,en,hindi,icons[index]]);
  const active=citizen&&view==='overview'?citizenSection||view:view;
  const label=citizen?(hi?'नागरिक नेविगेशन':'Citizen navigation'):(hi?'कार्यस्थल':'Workspace');
  return <><button className={'sidebar-scrim '+(open?'visible':'')} onClick={close} aria-label="Dismiss navigation"/><aside id="workspace-navigation" className={'sidebar '+(open?'open':'')} aria-label={label}>
    <div className="sidebar-head"><Brand/><button className="icon-btn sidebar-close" onClick={close} aria-label="Close navigation"><X size={19}/></button></div>
    <div className="nav-caption">{label}</div>
    <nav aria-label={label}>{links.map(([id,en,hindi,Icon])=><button key={id} onClick={()=>citizen?navigateCitizen(id):go(id)} className={'nav-item '+(id===active?'active':'')} aria-current={id===active?(id==='reports'||id==='safety'?'location':'page'):undefined}><Icon size={17}/><span>{hi?hindi:en}</span>{id===active&&<ChevronRight size={14} className="nav-arrow"/>}</button>)}</nav>
    <div className="sidebar-bottom"><div className="wallet"><div className="wallet-title"><Wallet size={14}/>{hi?'नागरिक कर्म वॉलेट':'CIVIC KARMA WALLET'}</div><strong>{karma} <small>/ 850 pts</small></strong><div className="wallet-track"><span style={{width:Math.min(100,karma/8.5)+'%'}}/></div><p>{hi?'सिटी बस पास लक्ष्य':'City bus pass goal · demo'}</p></div>
    <button className="btn btn-outline voice" onClick={()=>showReport(true)}><Mic size={15}/> {hi?'बोलकर रिपोर्ट करें':'Bolkar Report Karein'}</button>
    <footer><span className="online-dot"/> {hi?'सिमुलेशन चालू है':'Simulation online'}</footer></div>
  </aside></>;
}
