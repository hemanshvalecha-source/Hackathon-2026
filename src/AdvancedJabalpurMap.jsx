import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, LocateFixed, Plus, Minus, Layers3, X, ArrowUpRight, Radio, Droplets, Check, Truck } from 'lucide-react';
import { category, center } from './jabalpurData';
import { referencePhotos, useReportPhoto } from './reportPhotos';

const tiles = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const river=[[23.123,79.83],[23.111,79.841],[23.107,79.853],[23.1,79.862],[23.104,79.88],[23.11,79.903],[23.097,79.924],[23.105,79.945],[23.105,79.962],[23.095,79.983],[23.077,80.01]];
const arterial=[[23.139,79.855],[23.146,79.883],[23.151,79.9],[23.164,79.916],[23.165,79.943],[23.176,79.958],[23.19,79.953],[23.22,79.97]];
const districtLabels=[['JABALPUR',23.184,79.917],['ADHARTAL',23.215,79.977],['GARHA',23.139,79.887],['NAPIER TOWN',23.15,79.963],['NARMADA RIVER',23.093,79.893],['GWARIGHAT',23.109,79.948]];
const townBlocks=Array.from({length:30},(_,index)=>{
  const row=Math.floor(index/6), col=index%6;
  const lat=23.123+row*.020+(col%2)*.004, lng=79.867+col*.023+(row%2)*.005;
  return [[lat,lng],[lat+.002,lng+.013],[lat+.014,lng+.015],[lat+.013,lng+.004],[lat,lng]];
});

function iconFor(pin, critical) {
  const icon = pin.type==='pump'?'▰':pin.type==='shelter'?'✚':pin.type==='school'?'◆':pin.type==='custom'?'+':'';
  return L.divIcon({className:'radar-leaflet-icon',html:'<span class="pin-dot '+(critical?'pulse':'')+'" style="--pin:'+category[pin.type].color+'">'+icon+'</span>',iconSize:[20,20],iconAnchor:[10,10]});
}

function InspectionImage({pin,hasDepth,hi}){
  const uploaded=useReportPhoto(pin.photoId);
  const reference=pin.photoId?null:referencePhotos[pin.type]??(pin.type==='backflow'?referencePhotos.road:null);
  const source=uploaded||reference?.url;
  const [broken,setBroken]=useState(false);
  const Icon=hasDepth?Droplets:MapPin;
  return <><div className="inspection-art" style={{'--hazard':category[pin.type].color}}>{source&&!broken?<img src={source} onError={()=>setBroken(true)} alt={uploaded?'Photo attached to the practice report':'Illustrative reference photograph'}/>:<><Icon size={30}/><span>{hi?'सिमुलेटेड दृश्य':'SCENARIO DIAGRAM'}</span></>}</div>
    {source&&!broken&&(reference?<a className="photo-credit" href={reference.source} target="_blank" rel="noreferrer">Reference · {reference.credit}</a>:<span className="photo-credit">{pin.samplePhoto?'Reference photo · Matthew Larsen / Unsplash':'Photo from this device'}</span>)}</>;
}
export default function AdvancedJabalpurMap({pins,allPins=pins,filter,setFilter,hi,citizen,light,storm,rain,gates,route,alternate,flyTo,selected,setSelected,addPin,confirmations,confirm,dispatch,dispatches,resolved={},markCovered,citizenOnly=false,compact=false}) {
  const target=useRef(null), map=useRef(null), groups=useRef(null), initial=useRef(null);
  const [placing,setPlacing]=useState(false), [remaining,setRemaining]=useState(0);
  const placement=useRef({});
  placement.current={placing,select:setSelected,placeAt(coords){
    const pin=addPin(coords);
    setPlacing(false);
    setSelected(pin.id);
  }};
  const firstPins=useRef(allPins);
  useEffect(()=>{
    const instance=L.map(target.current,{center,zoom:12,zoomControl:false,zoomAnimation:false,fadeAnimation:false,minZoom:10,maxZoom:18,scrollWheelZoom:false});
    map.current=instance;
    initial.current=L.latLngBounds(firstPins.current.map(pin=>pin.coords));
    instance.fitBounds(initial.current,{padding:[22,20],maxZoom:12});
    instance.createPane('schematic').style.zIndex='190';
    const sketch=L.layerGroup().addTo(instance);
    const schematic={interactive:false,pane:'schematic'};
    townBlocks.forEach(points=>L.polygon(points,{...schematic,color:'#355859',weight:1,opacity:.5,fillColor:'#14373a',fillOpacity:.4}).addTo(sketch));
    L.polyline(arterial,{...schematic,color:'#577263',weight:3,opacity:.52}).addTo(sketch);
    L.polyline(river,{...schematic,color:'#245971',weight:6,opacity:.85}).addTo(sketch);
    districtLabels.forEach(([label,lat,lng])=>L.marker([lat,lng],{...schematic,keyboard:false,icon:L.divIcon({className:'fallback-label',html:label,iconSize:[110,16],iconAnchor:[55,8]})}).addTo(sketch));
    groups.current={shapes:L.layerGroup().addTo(instance),markers:L.layerGroup().addTo(instance),route:L.layerGroup().addTo(instance)};
    instance.on('click',event=>{
      if (!placement.current.placing) return;
      placement.current.placeAt([event.latlng.lat,event.latlng.lng]);
    });
    const observer=new ResizeObserver(()=>instance.invalidateSize({pan:false}));
    observer.observe(target.current);
    return ()=>{observer.disconnect();instance.remove();map.current=null;};
  },[]);
  useEffect(()=>{
    const instance=map.current;
    if (storm) return;
    const layer=L.tileLayer(tiles,{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'});
    layer.on('tileload',()=>target.current?.classList.add('tiles-loaded')).addTo(instance);
    return ()=>{target.current?.classList.remove('tiles-loaded');instance.removeLayer(layer);};
  },[storm]);
  useEffect(()=>{
    const {shapes,markers}=groups.current;
    shapes.clearLayers();
    markers.clearLayers();
    for (const pin of pins) {
      if (filter!=='all' && filter!==pin.type && selected!==pin.id) continue;
      const covered=Boolean(resolved[pin.id]);
      const high=!covered&&(pin.photoId||pin.type==='drain'&&(pin.depth>=60||rain>=105));
      if (['drain','road','backflow'].includes(pin.type)) {
        const radius=150+rain*(high?3.7:2.2)+((pin.type==='backflow'||pin.id==='omti')?gates*52:0);
        L.circle(pin.coords,{radius,color:category[pin.type].color,weight:1.3,opacity:.66,fillOpacity:.16,interactive:false}).addTo(shapes);
      }
      const marker=L.marker(pin.coords,{icon:iconFor(covered?{...pin,type:'shelter'}:pin,high),title:pin.name,riseOnHover:true,alt:pin.name});
      marker.on('add',()=>marker.getElement()?.setAttribute('aria-label',pin.name));
      marker.on('click',()=>{
        if(placement.current.placing) placement.current.placeAt(pin.coords);
        else placement.current.select(pin.id);
      }).addTo(markers);
    }
  },[pins,filter,rain,gates,selected,resolved]);
  useEffect(()=>{
    groups.current.route.clearLayers();
    if (!route) return;
    if(alternate&&!alternate.bypass)L.polyline(alternate.points,{color:'#ff6b74',weight:4,dashArray:'7 8'}).addTo(groups.current.route);
    L.polyline(route.points,{color:'#47ebc8',weight:5,dashArray:'10 7'}).addTo(groups.current.route);
  },[route,alternate]);
  const pin=pins.find(item=>item.id===selected);
  const targetPin=allPins.find(item=>item.id===flyTo);
  useEffect(()=>{
    if(!targetPin)return;
    const instance=map.current;
    const zoom=Math.max(13,instance.getZoom());
    const side=target.current.clientWidth>580?Math.min(160,target.current.clientWidth/4):0;
    const focus=instance.unproject(instance.project(targetPin.coords,zoom).add([side,0]),zoom);
    if(storm)instance.setView(focus,zoom,{animate:false});
    else instance.flyTo(focus,zoom,{duration:.55});
    return ()=>{if(map.current===instance)instance.stop();};
  },[targetPin,storm]);
  useEffect(()=>{
    if (!pin) return;
    function tick(){setRemaining(Math.max(0,Math.ceil(((pin.deadline??(Date.now()+24*3600000))-(resolved[pin.id]??Date.now()))/1000)*1000));}
    tick();
    const timer=setInterval(tick,1000);
    return ()=>clearInterval(timer);
  },[pin,resolved]);
  const sla=[Math.floor(remaining/3600000),Math.floor(remaining/60000)%60,Math.floor(remaining/1000)%60].map(x=>String(x).padStart(2,'0')).join(':');
  const keys=['all','drain','road','backflow','pump','shelter','school','hospital','stagnant','wire'];
  const hasDepth=pin && ['drain','road','backflow','custom','stagnant','wire'].includes(pin.type);
  const depth=hasDepth&&pin.type!=='custom'&&pin.depth!=null?Math.round(pin.depth+rain*.2+(pin.type==='backflow' ? gates*4:0)):null;
  return <section className={'panel map-panel '+(compact?'compact':'')}>
    <div className="panel-heading"><div className="section-icon"><Layers3 size={18}/></div><div><h2>{hi?'जबलपुर बाढ़ रडार':'Jabalpur Flood Radar'}</h2><p>{hi?'सिमुलेटेड खतरे और बचाव संसाधन':'Simulated hazards and response assets'}</p></div><span className="section-tag"><span className="online-dot"/>{hi?'रडार चालू':'RADAR ACTIVE'}</span></div>
    <div className="map-filters" aria-label="Map layers">{keys.map(key=><button key={key} className={key===filter?'chosen':''} aria-pressed={key===filter} onClick={()=>{setFilter(key);setSelected(null)}}>{key!=='all'&&<i style={{background:category[key].color}}/>}{key==='all'?(hi?'सभी अलर्ट':'All alerts'):(hi?category[key].hi:category[key].name)}</button>)}</div>
    <div className={'map-frame '+(placing?'placing':'')}><div ref={target} className={'leaflet-host '+(citizen||light?'street-light':'')} aria-label="Interactive Jabalpur flood map"/>
      <div className="map-tools"><button title="Zoom in" aria-label="Zoom in" onClick={()=>map.current.zoomIn()}><Plus size={16}/></button><button title="Zoom out" aria-label="Zoom out" onClick={()=>map.current.zoomOut()}><Minus size={16}/></button><button title="Fit all pins" aria-label="Fit all pins" onClick={()=>map.current.fitBounds(L.latLngBounds(allPins.map(item=>item.coords)),{padding:[22,22],maxZoom:12})}><LocateFixed size={16}/></button><button className={placing?'on':''} title="Drop inspection pin" aria-label="Drop inspection pin" aria-pressed={placing} onClick={()=>{setPlacing(!placing);setSelected(null)}}><MapPin size={16}/></button></div>
      {placing&&<div role="status" className="map-notice">{hi?'नया पिन जोड़ने के लिए नक्शे पर क्लिक करें।':'Select a location on the map to drop an inspection pin.'}</div>}
      {pin&&<article className="inspection" aria-label="Pin details">
        <button className="icon-btn close-drawer" onClick={()=>setSelected(null)} aria-label="Close pin details"><X size={17}/></button>
        <InspectionImage key={pin.id} {...{pin,hasDepth,hi}}/>
        <span className="inspection-type" style={{color:category[pin.type].color}}>{pin.hazardLabel||(hi?category[pin.type].hi:category[pin.type].label)}</span><h3>{hi?pin.hi:pin.name}</h3>
        <p className="mono">{pin.coords[0].toFixed(4)}° N, {pin.coords[1].toFixed(4)}° E</p>
        {pin.description&&<p>{pin.description}</p>}
        <dl>{depth!==null&&<div><dt>{hi?'पानी की गहराई':'Water depth'}</dt><dd>{depth} cm</dd></div>}<div><dt>{hi?'वार्ड अधिकारी':'Ward officer'}</dt><dd>{pin.officer}</dd></div>{hasDepth&&<div><dt>{hi?'समय शेष':'Demo SLA'}</dt><dd className="mono">{sla}</dd></div>}</dl>
        {hasDepth&&<div className="inspection-actions"><button className="btn btn-outline" onClick={()=>confirm(pin.id)}><Check size={14}/>{hi?'पुष्टि करें':'Confirm alert'} ({confirmations[pin.id]||0})</button>{!citizenOnly&&pin.type!=='wire'&&<button className="btn btn-primary" onClick={()=>dispatch(pin.id)} disabled={Boolean(dispatches[pin.id]||resolved[pin.id])}><Truck size={14}/>{dispatches[pin.id]?(hi?'पंप रवाना':'Pump assigned'):(hi?'पंप भेजें':'Deploy suction pump')}</button>}{!citizenOnly&&pin.type==='drain'&&<button className="btn btn-outline" disabled={Boolean(resolved[pin.id])} onClick={()=>markCovered(pin.id)}>{resolved[pin.id]?'Drain covered':'Mark drain covered'}</button>}</div>}
      </article>}
    </div>
    <div className="map-foot"><span><Radio size={12}/>{storm?(hi?'स्थानीय मानचित्र':'LOCAL SCHEMATIC'):(hi?'अभ्यास परतें':'SCENARIO LAYERS')}</span><span>{pins.length} {hi?'मानचित्र पिन':'mapped locations'} <ArrowUpRight size={12}/></span></div>
  </section>;
}
