import { useEffect, useMemo, useRef, useState } from 'react';
import { Activity, ArrowUpRight, BellRing, CloudRain, Droplets, Radio, ShieldCheck, Siren, Waves, WifiOff } from 'lucide-react';
import SidebarNav from './SidebarNav';
import TopControlBar from './TopControlBar';
import AdvancedJabalpurMap from './AdvancedJabalpurMap';
import FloodSimulatorBento from './FloodSimulatorBento';
import DryPathRouter from './DryPathRouter';
import AuthLoginModal, { profiles } from './AuthLoginModal';
import HazardReportModal from './HazardReportModal';
import CitizenHomeView from './CitizenHomeView';
import GovtCommandView from './GovtCommandView';
import MonsoonPhotoGuide from './MonsoonPhotoGuide';
import { mixResults } from './TopMixSearchBar';
import { savePhoto } from './reportPhotos';
import AccountabilityProofBoard from './AccountabilityProofBoard';
import EmergencyFleetHub from './EmergencyFleetHub';
import { category, demoAlerts, initialPins, localState, modules, simulateRoute } from './jabalpurData';

const initialHeading={
  radar:['Interactive flood radar','इंटरैक्टिव बाढ़ रडार'],
  simulator:['What-if flood simulator','क्या हो अगर बाढ़ सिमुलेटर'],
  router:['Dry-path router','सूखा मार्ग खोजें'],
  board:['Ward accountability','वार्ड जवाबदेही'],
  fleet:['Pump fleet & shelters','पंप दल और राहत शिविर']
};
const storageKey='varshakavach-demo-v1';
const initialStore={reports:[],custom:[],confirmations:{},dispatches:{},resolved:{},karma:0,deadline:Date.now()+24*3600000};
const alertTimes=['2 min ago','12 min ago','28 min ago'];
const descriptions=['Submerged open drain','Clogged nala watch','Narmada backflow watch'];
const hindiDescriptions=['जलमग्न खुली नाली','बंद नाले की निगरानी','नर्मदा बैकफ्लो की निगरानी'];
const dataExport = { ...initialStore, ...localState(storageKey,{}) };

function AlertList({hi,inspect,all,visiblePins}) {
  return <section className="panel alerts-panel"><div className="panel-heading"><div className="section-icon"><BellRing size={18}/></div><div><h2>{hi?'हाल के अलर्ट':'Recent Alerts'}</h2><p>{hi?'अभ्यास की घटनाएँ':'Scenario event feed'}</p></div></div>
    <div className="alert-list">{demoAlerts.map((id,index)=>{const pin=visiblePins.find(item=>item.id===id);if(!pin)return null;const Icon=[Siren,Droplets,Waves][index];return <button key={id} className="alert-item" onClick={()=>inspect(id)}>
      <div className="alert-icon" style={{color:category[pin.type].color}}><Icon size={18}/></div><div><strong>{hi?pin.hi:pin.name}</strong><span>{hi?hindiDescriptions[index]:descriptions[index]}</span><small>{hi?[ '२ मिनट पहले','१२ मिनट पहले','२८ मिनट पहले'][index]:alertTimes[index]}</small></div><ArrowUpRight size={14} className="alert-arrow"/>
    </button>})}</div><button className="all-alerts" onClick={all}>{hi?'रडार पर सभी अलर्ट देखें':'View all alerts'}<ArrowUpRight size={15}/></button>
  </section>;
}
export default function App() {
  const [view,setView]=useState('overview'),[filter,setFilter]=useState('all'),[selected,setSelected]=useState(null);
  const [hi,setHi]=useState(false),[light,setLight]=useState(false),[storm,setStorm]=useState(false);
  const [profile,setProfile]=useState(null),[loginTab,setLoginTab]=useState(null),[query,setQuery]=useState(''),[flyTo,setFlyTo]=useState(null);
  const [citizenSection,setCitizenSection]=useState(null);
  const [rain,setRain]=useState(32),[gates,setGates]=useState(2),[alerts,setAlerts]=useState(0),[routeChoice,setRoute]=useState(null);
  const [db,setDb]=useState(dataExport),[report,setReport]=useState(null),[menu,setMenu]=useState(false),[toast,setToast]=useState(''),[offline,setOffline]=useState(false);
  const level=Math.min(422.92,421.4+Math.max(0,gates-2)*.245+Math.max(0,rain-32)*.0019).toFixed(2);
  const risk=Math.max(0,Math.min(100,Math.round(38+(rain-32)*54/118+Math.max(0,gates-2)*1.2)));
  const aboveThreshold=useRef(false);
  const toastTimeout=useRef();
  const citizen=profile?.role==='citizen';
  const officer=profile?.role==='officer';
  const ownReports=db.reports.filter(item=>item.owner==='citizen');
  const karma=citizen?850+ownReports.length*50+(db.citizenBonus||0):db.karma;
  const pins=useMemo(()=>[...initialPins.map(pin=>({...pin,deadline:db.deadline})),...db.custom,...db.reports.filter(item=>item.coords).map(item=>({...item,name:item.location,hi:item.location,depth:null,ward:item.ward||'Citizen report',officer:'Unassigned'}))],[db.deadline,db.custom,db.reports]);
  const matches=useMemo(()=>mixResults(pins,query),[pins,query]);
  const visiblePins=useMemo(()=>{
    if(!query.trim())return pins;
    const ids=new Set(matches.map(item=>item.pin.id));
    return pins.filter(pin=>ids.has(pin.id)||pin.id===selected);
  },[pins,query,matches,selected]);
  const route=useMemo(()=>routeChoice?simulateRoute(routeChoice.start,routeChoice.end,risk):null,[routeChoice,risk]);
  const alternate=useMemo(()=>routeChoice&&risk>=55?simulateRoute(routeChoice.start,routeChoice.end,0):null,[routeChoice,risk]);

  useEffect(()=>{document.documentElement.lang=hi?'hi':'en'},[hi]);
  useEffect(()=>{try{localStorage.setItem(storageKey,JSON.stringify(db))}catch{}},[db]);
  useEffect(()=>{
    if(risk>=75&&!aboveThreshold.current)setAlerts(count=>count+1);
    aboveThreshold.current=risk>=75;
  },[risk]);
  useEffect(()=>{
    if(!import.meta.env.PROD||!navigator.serviceWorker) return;
    function ready(event){if(event.data==='shell-ready')setOffline(true);}
    navigator.serviceWorker.addEventListener('message',ready);
    navigator.serviceWorker.register('/sw.js').then(()=>navigator.serviceWorker.ready).then(registration=>{
      const local=performance.getEntriesByType('resource').map(entry=>new URL(entry.name)).filter(url=>url.origin===location.origin&&url.pathname.startsWith('/assets/')).map(url=>url.pathname);
      const assetLinks=[...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(element=>new URL(element.src||element.href)).filter(url=>url.origin===location.origin).map(url=>url.pathname);
      registration.active?.postMessage([...new Set(['/',...local,...assetLinks])]);
    }).catch(()=>{});
    return ()=>navigator.serviceWorker.removeEventListener('message',ready);
  },[]);
  useEffect(()=>()=>clearTimeout(toastTimeout.current),[]);
  useEffect(()=>{
    if(!citizenSection)return;
    const frame=requestAnimationFrame(()=>{
      const target=document.getElementById('citizen-'+citizenSection.id);
      target?.focus({preventScroll:true});
      target?.scrollIntoView({behavior:storm?'instant':'smooth',block:'start'});
    });
    return ()=>cancelAnimationFrame(frame);
  },[citizenSection,storm]);
  useEffect(()=>{
    if(!menu)return;
    const onKey=event=>{
      if(event.key!=='Escape')return;
      setMenu(false);
      document.querySelector('.menu-trigger')?.focus();
    };
    document.addEventListener('keydown',onKey);
    return ()=>document.removeEventListener('keydown',onKey);
  },[menu]);

  function notify(message){setToast(message);clearTimeout(toastTimeout.current);toastTimeout.current=setTimeout(()=>setToast(''),4500);}
  function go(next,layer='all'){
    setView(next);setMenu(false);setFilter(layer);setSelected(null);setFlyTo(null);setCitizenSection(null);
    if(next!=='radar')setRoute(null);
    window.scrollTo({top:0,behavior:storm?'instant':'smooth'});
  }
  function navigateCitizen(section){
    if(section==='reports'||section==='safety'){
      go('overview');
      setCitizenSection({id:section});
    }else go(section);
  }
  function inspect(id){go('radar');setSelected(id);setFlyTo(id);}
  function showRoute(value){setQuery('');go('radar');setRoute(value)}
  function switchProfile(role){setProfile(profiles[role]??null);setLoginTab(null);setQuery('');setLight(false);go('overview')}
  function demo(){setRain(150);setGates(2);notify(hi?'150mm का अभ्यास चालू है।':'150 mm/h cloudburst scenario applied to the radar.');}
  function reset(){setRain(32);setGates(2);setAlerts(0);notify(hi?'सिमुलेशन रीसेट किया गया।':'Scenario reset.');}
  function showReport(voice,initialType){setReport({voice,initialType});}
  function addPin(coords){
    const pin={id:crypto.randomUUID(),name:'Custom inspection pin',hi:'निरीक्षण पिन',type:'custom',coords,depth:0,ward:'Citizen inspection',officer:'Unassigned',deadline:Date.now()+24*3600000};
    setDb(old=>({...old,custom:[...old.custom,pin]}));setFilter('all');return pin;
  }
  async function saveReport({photoFile,...fields}){
    const id=crypto.randomUUID();
    if(photoFile)await savePhoto(id,photoFile);
    setDb(old=>({...old,karma:old.karma+50,reports:[...old.reports,{...fields,id,owner:profile?.role??'guest',photoId:photoFile?id:null,deadline:Date.now()+24*3600000}]}));
    setReport(null);setQuery('');notify(hi?'रिपोर्ट सहेजी गई · +50 कर्म अंक':'Practice report saved · +50 karma points');
    inspect(id);
  }
  function confirm(id){
    setDb(old=>({...old,confirmations:{...old.confirmations,[id]:(old.confirmations[id]||0)+1},karma:old.karma+(citizen||old.confirmations[id]?0:5),citizenBonus:(old.citizenBonus||0)+(citizen&&!old.confirmations[id]?5:0)}));
    notify(hi?'अलर्ट की पुष्टि दर्ज की गई।':'Scenario confirmation recorded.');
  }
  function dispatch(id){
    if(!officer){setLoginTab('officer');return}
    if(db.dispatches[id])return;
    const available=pins.find(pin=>pin.type==='pump'&&!Object.values(db.dispatches).includes(pin.id));
    if(!available){notify(hi?'सभी अभ्यास पंप आवंटित हैं।':'All demo pump units are assigned.');return;}
    setDb(old=>({...old,dispatches:{...old.dispatches,[id]:available.id}}));
    notify(hi?'अभ्यास पंप आवंटित किया गया।':available.name+' assigned in this scenario.');
  }
  function markCovered(id){
    if(!officer){setLoginTab('officer');return}
    setDb(old=>({...old,resolved:{...old.resolved,[id]:Date.now()}}));
    notify(hi?'नाली ढकने की स्थिति दर्ज की गई।':'Drain marked covered in this scenario.');
  }
  const mapProps={pins:visiblePins,allPins:pins,filter,setFilter,hi,citizen,light,storm,rain,gates,route,alternate,flyTo,selected,setSelected,addPin,confirmations:db.confirmations,confirm,dispatch,dispatches:db.dispatches,citizenOnly:citizen,resolved:db.resolved,markCovered};
  const stats=[
    [CloudRain,hi?'बारिश की तीव्रता':'Rainfall intensity',rain,'mm/hr',hi?'अभ्यास की वर्तमान दर':'Current scenario rate','teal','simulator'],
    [Siren,hi?'खुली नालियाँ':'Open drain traps',pins.filter(pin=>pin.type==='drain').length,'',hi?'मानचित्र पर चिह्नित':'Mapped across wards','coral','radar','drain'],
    [Waves,hi?'बरगी बाँध स्तर':'Bargi Dam level',level,'m',hi?'गेट खुले हैं':gates+' gates open','blue','simulator'],
    [ShieldCheck,hi?'राहत शिविर':'Relief shelters',2,'',hi?'अभ्यास शिविर':'Scenario refuge sites','green','radar','shelter']
  ];
  const overviewStats=<div className="stat-grid">{stats.map(([Icon,label,value,unit,detail,tone,destination,layer])=><button key={label} onClick={()=>go(destination,layer)} className={'stat-card panel '+tone}><div className="stat-top"><span className="stat-icon"><Icon size={17}/></span><span>{label}</span><ArrowUpRight size={14} className="stat-arrow"/></div><strong>{value}{unit&&<small> {unit}</small>}</strong><p>{detail}</p></button>)}</div>;
  return <div className={'app '+(light||citizen?'light ':'')+(citizen?'citizen-app ':'')+(storm?'storm':'')}>
    <SidebarNav {...{view,go,hi,karma,showReport,open:menu,close:()=>setMenu(false),citizen,citizenSection:citizenSection?.id,navigateCitizen}}/>
    <div className="main-shell"><TopControlBar {...{hi,setHi,citizen,light,setLight,storm,setStorm,profile,openLogin:(role='choose')=>setLoginTab(role),home:()=>go('overview'),menu:()=>setMenu(true),menuOpen:menu,search:{query,setQuery,results:matches,choose:inspect}}}/>
      <main className="content">
        <div className="page-head"><div><span className="section-label"><Activity size={14}/>{citizen?(hi?'नागरिक ऐप':'CITIZEN APP'):(hi?'मानसून संचालन':'MONSOON OPERATIONS')}</span><h2>{view==='overview'?(citizen?(hi?'मेरा मोहल्ला':'My neighborhood'):(hi?modules[0][2]:modules[0][1])):initialHeading[view][hi?1:0]}</h2></div><div className="page-controls"><span className="simulation-badge"><span className="online-dot"/>{hi?'अभ्यास मोड':'SIMULATION MODE'}</span>{storm&&<span className="section-tag"><WifiOff size={14}/>{offline?'OFFLINE CACHE READY':'LOW-DATA MODE'}</span>}</div></div>
        {view==='overview'&&(citizen?
          <CitizenHomeView {...{hi,profile,karma,mapProps,risk,showRoute,inspect,go,pins:visiblePins,openReport:showReport,reports:ownReports,resolved:db.resolved,photos:<MonsoonPhotoGuide {...{hi,storm,inspect}}/>}}/>:
          <GovtCommandView {...{hero:{hi,risk,go,demo,level,gates,showReport},stats:overviewStats,mapProps,alerts:<AlertList {...{hi,inspect,visiblePins,all:()=>go('radar')}}/>}}/>)}
        {view==='radar'&&<><div className="radar-actions">{route&&<span className="route-summary"><Radio size={15}/> {hi?'अभ्यास मार्ग':'Scenario route'} · {route.distance} km <button className="btn btn-outline" onClick={()=>setRoute(null)}>{hi?'साफ़ करें':'Clear route'}</button></span>}<button className="btn btn-primary" onClick={()=>setReport({voice:false,pin:pins.find(item=>item.id===selected)})}><Siren size={15}/>{hi?'खुली नाली रिपोर्ट करें':'Report open drain'}</button></div><AdvancedJabalpurMap {...mapProps}/></>}
        {view==='simulator'&&<><FloodSimulatorBento {...{hi,risk,rain,setRain,gates,setGates,level,alerts,broadcast:()=>setAlerts(count=>count+1),demo,reset}}/><div className="section-gap"><AdvancedJabalpurMap {...mapProps} compact/></div></>}
        {view==='router'&&<DryPathRouter {...{hi,risk,showRoute}}/>}
        {view==='board'&&<AccountabilityProofBoard {...{hi,dispatches:db.dispatches,inspect,reports:db.reports,resolved:db.resolved,markCovered,dispatch}}/>}
        {view==='fleet'&&<EmergencyFleetHub {...{hi,pins:visiblePins,dispatches:db.dispatches,inspect}}/>}
        {view==='overview'&&!citizen&&<MonsoonPhotoGuide {...{hi,storm,inspect}}/>}
        <footer className="app-footer"><span>VARSHAKAVACH · जबलपुर</span><span>{hi?'अभ्यास डेटा · लाइव आपातकालीन फीड नहीं':'Scenario data · For preparedness practice'}</span></footer>
      </main>
    </div>
    {toast&&<div className="toast" role="status"><ShieldCheck size={19}/>{toast}</div>}
    {loginTab&&<AuthLoginModal {...{hi,current:profile,initialRole:loginTab==='choose'?undefined:loginTab,close:()=>setLoginTab(null),login:switchProfile,signOut:()=>switchProfile(null)}}/>}
    {report&&<HazardReportModal {...{hi,wantsVoice:report.voice,pin:report.pin,initialType:report.initialType,close:()=>setReport(null),send:saveReport,storedHashes:db.reports.map(item=>item.photoHash)}}/>}
  </div>;
}
