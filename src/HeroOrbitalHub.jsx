import { useState } from 'react';
import { ArrowUpRight, Play, Radar, Waves, Route, ScanLine, Wallet, MapPin } from 'lucide-react';

export default function HeroOrbitalHub({hi,risk,go,demo,level,gates,showReport}) {
  const [sonar,setSonar]=useState(false);
  const critical=risk>=75;
  const nodes=[
    ['orb-top',Radar,'OPEN DRAIN RADAR','14 traps mapped','खुली नाली रडार',()=>go('radar','drain')],
    ['orb-right',Waves,'BARGI DAM',level+' m · '+gates+' gates','बरगी बाँध',()=>go('simulator')],
    ['orb-bottom',Route,'DRY-PATH ROUTER','2W / Auto','सूखा मार्ग',()=>go('router')],
    ['orb-left',Wallet,'CITIZEN KARMA','2,480 active','नागरिक कर्म',()=>showReport(false)]
  ];
  const ticks=Array.from({length:72},(_,i)=><line key={i} x1="260" y1={i%6===0?26:29} x2="260" y2="33" transform={'rotate('+i*5+' 260 160)'} opacity={i%6===0?.65:.22}/>);
  return <section className={'hero '+(critical?'critical':'')} aria-label={hi?'मानसून कमांड केंद्र':'Monsoon command overview'}>
    <div className="hero-copy"><div className="eyebrow"><span className="online-dot"/>{hi?'जबलपुर की मानसून सुरक्षा प्रणाली':'JABALPUR’S URBAN RESILIENCE SYSTEM'}</div>
    <h1>{hi?'मानसून सुरक्षा।':'Monsoon safety.'}<br/><em>{hi?'एक नए रूप में।':'Reimagined.'}</em></h1>
    <p>{hi?'खुली नालियों, जलमग्न अंडरपास, बरगी बाँध अलर्ट और दोपहिया मार्गों के लिए एक कमांड नेटवर्क।':'One connected network for invisible open drains, waterlogged underpasses, Bargi Dam alerts, and safer two-wheeler routes.'}</p>
    <div className="hero-actions"><button className="btn btn-primary" onClick={()=>go('radar','all')}>{hi?'लाइव बाढ़ नक्शा देखें':'Explore Live Flood Map'}<ArrowUpRight size={17}/></button><button className="btn btn-outline" onClick={demo}><Play size={14}/>{hi?'150mm डेमो चलाएँ':'Run 150mm Cloudburst Demo'}</button></div>
    <div className="coordinates"><MapPin size={13}/><span>23.1815° N, 79.9864° E</span><span className="coord-divider"/><span>{hi?'जबलपुर, भारत':'JABALPUR, INDIA'}</span></div></div>
    <div className="orbital">
      <svg className="orbital-grid" viewBox="0 0 520 320" role="presentation">
        <defs><radialGradient id="core-glow"><stop stopColor="currentColor" stopOpacity=".22"/><stop offset=".64" stopColor="currentColor" stopOpacity=".08"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></radialGradient><linearGradient id="beam"><stop stopColor="currentColor" stopOpacity="0"/><stop offset="1" stopColor="currentColor" stopOpacity=".28"/></linearGradient></defs>
        <circle cx="260" cy="160" r="150" fill="url(#core-glow)"/>
        <g fill="none" stroke="currentColor"><circle cx="260" cy="160" r="130" opacity=".14"/><circle cx="260" cy="160" r="109" opacity=".2" strokeDasharray="2 5"/><circle cx="260" cy="160" r="89" opacity=".26"/><circle cx="260" cy="160" r="69" opacity=".18"/><circle cx="260" cy="160" r="49" opacity=".19"/>{ticks}
        <path d="M260 13v294M108 160h304" opacity=".15"/><ellipse className="orbit-path" cx="260" cy="160" rx="184" ry="64" transform="rotate(-27 260 160)" opacity=".48" strokeDasharray="4 5"/><ellipse cx="260" cy="160" rx="184" ry="64" transform="rotate(27 260 160)" opacity=".26"/>
        <path className="sweep" d="M260 160 L260 32 A128 128 0 0 1 370 95 Z" fill="url(#beam)" stroke="none"/>
        <circle cx="350" cy="87" r="4" fill="currentColor"/><circle cx="138" cy="198" r="3" fill="currentColor"/><circle cx="361" cy="239" r="2.5" fill="currentColor"/></g>
      </svg>
      {sonar?<div className="sonar-reveal"><div className="sonar-water"/><div className="drain-hole"/><span>{hi?'जलमग्न नाली':'SUBMERGED DRAIN'}</span></div>:<div className="radar-core"><small>VARSHAKAVACH AI CORE</small><strong>{risk}<sup>%</sup></strong><span><i/>{critical?(hi?'गंभीर जोखिम':'CRITICAL RISK'):(hi?'सामान्य स्थिति':'NORMAL STATUS')}</span></div>}
      {nodes.map(([cls,Icon,label,value,hindi,action])=><button className={'orbit-node '+cls} key={cls} onClick={action}><div className="node-icon"><Icon size={15}/></div><div><small>{hi?hindi:label}</small><strong>{value}</strong></div></button>)}
      <button className="sonar-toggle" aria-pressed={sonar} onClick={()=>setSonar(!sonar)}><ScanLine size={13}/>{hi?'नाली सोनार':'X-Ray Drain Sonar'}<i/></button>
    </div>
  </section>;
}
