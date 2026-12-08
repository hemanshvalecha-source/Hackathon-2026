import { CloudRain, Waves, Smartphone, Send, Zap, Droplets, AlertTriangle, RotateCcw } from 'lucide-react';
export default function FloodSimulatorBento({rain,setRain,gates,setGates,level,risk,hi,alerts,broadcast,demo,reset}) {
  return <div className="simulation-grid">
    <section className="panel module-card rainfall"><div className="module-icon"><CloudRain size={24}/></div><h2>{hi?'बारिश की तीव्रता':'Rainfall intensity'}</h2><p>{hi?'बारिश बदलें और रडार पर खतरे का क्षेत्र देखें।':'Adjust the rainfall to see flood zones grow on the radar.'}</p>
      <div className="big-reading"><strong>{rain}</strong><span>mm/hr</span></div>
      <label className="slider-label" htmlFor="rainfall">{hi?'बारिश की दर':'Rainfall rate'}</label><input id="rainfall" type="range" min="0" max="180" value={rain} onChange={event=>setRain(Number(event.target.value))}/><div className="range-labels"><span>0 mm</span><span>90 mm</span><span>180 mm</span></div>
      <div className={'risk-meter '+(risk>=75?'critical':'')}><span>{hi?'शहर का जोखिम':'Citywide risk'}</span><strong>{risk}%</strong><div><i style={{width:risk+'%'}}/></div></div>
      <div className="module-actions"><button className="btn btn-primary" onClick={demo}><Zap size={14}/>{hi?'150mm डेमो':'Run 150mm demo'}</button><button className="btn btn-outline" onClick={reset}><RotateCcw size={14}/>{hi?'रीसेट':'Reset'}</button></div>
    </section>
    <section className="panel module-card dam"><div className="module-icon"><Waves size={24}/></div><h2>{hi?'बरगी बाँध':'Bargi Dam telemetry'}</h2><p>{hi?'गेट बदलकर नदी के सिमुलेटेड स्तर को देखें।':'Adjust the gates to model river backflow conditions.'}</p>
      <div className="tank-wrap"><div className="tank"><div className="tank-water" style={{height:Math.min(96,29+(Number(level)-421.4)*48)+'%'}}><i/></div><div className="tank-danger"/><div className="tank-reading"><Droplets size={15}/>{level} m</div></div><div className="tank-ticks"><strong>422.76 m</strong><span>422.00 m</span><span>421.40 m</span></div></div>
      <label className="slider-label" htmlFor="gates">{hi?'खुले गेट':'Open gates'} <strong>{gates} / 7</strong></label><input id="gates" type="range" min="0" max="7" value={gates} onChange={event=>setGates(Number(event.target.value))}/><div className="range-labels"><span>0</span><span>7</span></div>
      {gates>=5&&<p className="warning-text"><AlertTriangle size={15}/>{hi?'ग्वारीघाट और ओमती नाला पर सतर्कता':'Backflow watch at Gwarighat and Omti Nala'}</p>}
    </section>
    <section className="panel module-card broadcast"><div className="module-icon"><Smartphone size={24}/></div><h2>{hi?'अलर्ट प्रसारण':'Alert broadcast'}</h2><p>{hi?'द्विभाषी संदेश का पूर्वावलोकन':'Preview the bilingual WhatsApp and SMS alert.'}</p>
      <div className="phone"><div className="phone-status"><span>09:41</span><span>●●●  4G</span></div><div className="phone-title">VarshaKavach <span>DEMO</span></div>
        {alerts?<div key={alerts} className="phone-alert"><strong>⚠ JABALPUR FLOOD ALERT</strong><p>Scenario: 2.5 ft of water and an open-drain hazard at Madan Mahal Underpass. Avoid the underpass.</p><p>अभ्यास: मदन महल अंडरपास में 2.5 फ़ीट पानी और खुली नाली का खतरा। अंडरपास से दूर रहें।</p></div>:<p className="phone-idle">{hi?'अलर्ट के लिए प्रतीक्षा':'Waiting for a broadcast'}</p>}
      </div><button className="btn btn-primary" onClick={broadcast}><Send size={14}/>{hi?'अलर्ट का परीक्षण':'Test broadcast alert'}</button>
    </section>
  </div>;
}
