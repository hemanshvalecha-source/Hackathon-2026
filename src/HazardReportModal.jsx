import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Camera, CloudRain, LocateFixed, Mic, ScanLine, Send, Waves, X, Zap } from 'lucide-react';
import { center, localities } from './jabalpurData';
import { inspectImage, referencePhotos } from './reportPhotos';

const choices=[
  ['drain','Uncovered Drainage Chamber','खुला जल निकासी कक्ष',AlertTriangle],
  ['road','Severe Road Waterlogging','सड़क पर गंभीर जलभराव',CloudRain],
  ['backflow','Clogged Nala / Overflow','बंद नाला / ओवरफ्लो',Waves],
  ['wire','Fallen Electric Wire','गिरा बिजली का तार',Zap],
  ['stagnant','Stagnant Water','ठहरा हुआ पानी',ScanLine]
];
export default function HazardReportModal({hi,wantsVoice,pin,initialType,close,send,storedHashes}){
  const dialog=useRef(null),speech=useRef(null),scan=useRef(0),submission=useRef(false);
  const [type,setType]=useState(initialType??'drain'),[ward,setWard]=useState(localities.find(place=>place.name===pin?.ward)?.name??'');
  const [description,setDescription]=useState(''),[status,setStatus]=useState(''),[photo,setPhoto]=useState(null);
  const [coords,setCoords]=useState(pin?.coords??null),[busy,setBusy]=useState(false),[sending,setSending]=useState(false),[scanned,setScanned]=useState(null);
  const [voiceLang,setVoiceLang]=useState(hi?'hi-IN':'en-IN');
  const location=localities.find(place=>place.name===ward);
  const actualCoords=coords??location?.coords;
  const source=photo?.preview;
  useEffect(()=>{
    dialog.current.showModal();
    return ()=>{scan.current+=1;speech.current?.abort()};
  },[]);
  useEffect(()=>()=>{if(source?.startsWith('blob:')) URL.revokeObjectURL(source)},[source]);
  function record(){
    const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!Recognition){setStatus('Voice input is unavailable in this browser. You can type your report.');return}
    if(speech.current){speech.current.stop();return}
    const recognition=new Recognition();recognition.lang=voiceLang;
    recognition.onresult=event=>setDescription(value=>[value,event.results[0][0].transcript].filter(Boolean).join(' ').slice(0,500));
    recognition.onerror=()=>setStatus('Voice input was unavailable. You can type your report.');
    recognition.onend=()=>{speech.current=null;setStatus(value=>value==='Listening…'?'':value)};
    try{recognition.start();speech.current=recognition;setStatus('Listening…')}catch{setStatus('Microphone is unavailable.')}
  }
  function locate(){
    if(!navigator.geolocation){setStatus('Device location is unavailable. Choose a neighborhood.');return}
    setStatus(hi?'डिवाइस का स्थान खोज रहे हैं…':'Checking device location…');
    navigator.geolocation.getCurrentPosition(({coords:position})=>{
      const point=[position.latitude,position.longitude];
      if(Math.abs(point[0]-center[0])>.12||Math.abs(point[1]-center[1])>.16){setStatus('Device location is outside the Jabalpur demo area. Choose a neighborhood.');return}
      const distance=place=>Math.hypot(place.coords[0]-point[0],place.coords[1]-point[1]);
      const nearest=[...localities].sort((a,b)=>distance(a)-distance(b))[0];
      setWard(nearest.name);setCoords(point);setStatus('Device location selected.');
    },()=>setStatus('Location was unavailable. Choose a neighborhood.'),{timeout:6500,maximumAge:60000});
  }
  async function selectPhoto(file,sample=false){
    if(!file)return;
    const sequence=++scan.current;
    setScanned(null);setBusy(true);setStatus('');
    setPhoto({preview:URL.createObjectURL(file),file,sample});
    try{
      const [check]=await Promise.all([inspectImage(file,actualCoords,storedHashes),new Promise(resolve=>setTimeout(resolve,1500))]);
      if(sequence===scan.current)setScanned(check);
    }catch(error){if(sequence===scan.current){setStatus(error.message||'This image cannot be opened.');setPhoto(null)}}
    finally{if(sequence===scan.current)setBusy(false)}
  }
  async function sample(){
    try{
      const result=await fetch(referencePhotos.drain.url);
      if(!result.ok)throw new Error();
      await selectPhoto(new File([await result.blob()],'reference-drain.jpg',{type:'image/jpeg'}),true);
    }catch{setStatus('Reference photo is unavailable. You can choose your own photo.')}
  }
  async function submit(event){
    event.preventDefault();
    if(submission.current)return;
    if(!actualCoords||!description.trim()){setStatus(hi?'स्थान और विवरण भरें।':'Choose a location and add a description.');return}
    submission.current=true;setSending(true);
    const entry=choices.find(([id])=>id===type);
    try{
      await send({type,coords:actualCoords,ward:ward||pin?.ward||'Jabalpur',wardNumber:location?.wardNumber,location:pin?.name||ward||'Jabalpur inspection pin',hazardLabel:entry[hi?2:1],description:description.trim(),photoFile:photo?.file,photoHash:scanned?.hash,samplePhoto:photo?.sample});
    }catch{setStatus('The report could not be saved. Try again.');setSending(false);submission.current=false}
  }
  return <dialog ref={dialog} className="report-dialog panel report-wizard" aria-labelledby="report-title" onCancel={event=>{event.preventDefault();close()}} onClick={event=>{if(event.target===dialog.current)close()}}>
    <form onSubmit={submit}>
      <button className="icon-btn close-drawer" type="button" aria-label="Close report" onClick={close}><X size={18}/></button>
      <div className="module-icon"><Camera size={22}/></div><h2 id="report-title">{hi?'खतरे की रिपोर्ट करें':'File a hazard report'}</h2>
      <p>{hi?'अभ्यास रिपोर्ट इसी ब्राउज़र में सहेजी जाएगी।':'Practice reports and photos are stored in this browser.'}</p>
      <fieldset><legend>{hi?'खतरे की श्रेणी':'Hazard category'}</legend><div className="hazard-choices">{choices.map(([id,en,hindi,Icon])=><button type="button" key={id} aria-pressed={id===type} onClick={()=>setType(id)}><Icon size={18}/>{hi?hindi:en}</button>)}</div></fieldset>
      <fieldset><legend>{hi?'स्थान और वार्ड':'Location and ward'}</legend><div className="form-inline"><select aria-label="Pick a locality or ward" value={ward} onChange={event=>{setWard(event.target.value);setCoords(null)}}><option value="">{hi?'इलाका चुनें':'Choose a locality'}</option>{localities.map(place=><option key={place.name} value={place.name}>{place.name} · Ward {place.wardNumber}</option>)}</select><button type="button" className="btn btn-outline" onClick={locate}><LocateFixed size={15}/>{hi?'GPS से पता करें':'Use device GPS'}</button></div>{actualCoords&&<small className="mono">{actualCoords[0].toFixed(4)}° N, {actualCoords[1].toFixed(4)}° E</small>}</fieldset>
      <fieldset><legend>{hi?'फ़ोटो और जाँच':'Photo and checks'}</legend>
        <div className="report-tools"><label className="btn btn-outline photo-upload"><Camera size={15}/>{hi?'फ़ोटो चुनें':'Upload photo'}<input aria-label="Upload hazard photo" type="file" accept="image/*" onChange={event=>selectPhoto(event.target.files[0])}/></label><button type="button" className="btn btn-outline" onClick={sample} disabled={busy}>{hi?'संदर्भ फ़ोटो':'Use reference drain photo'}</button></div>
        {source&&<div className={'scanner-preview '+(busy?'scanning':'')}><img src={source} alt={photo.sample?'Reference drain photo':'Selected hazard photo'}/><i/><b/></div>}
        {photo?.sample&&<a className="photo-credit" href={referencePhotos.drain.source} target="_blank" rel="noreferrer">{referencePhotos.drain.credit}</a>}
        {busy&&<p role="status">{hi?'फ़ोटो की जाँच चल रही है…':'Checking image…'}</p>}
        {scanned&&<div className="scanner-checks" aria-live="polite"><span>✓ {scanned.width} × {scanned.height} px</span><span>{actualCoords?'✓ Report location selected':'• Report location pending'}</span><span>{scanned.duplicate?'• Duplicate image found':'✓ No exact duplicate in local history'}</span></div>}
      </fieldset>
      <label>{hi?'आपने क्या देखा?':'What did you see?'}<textarea rows="3" maxLength="500" required value={description} onChange={event=>setDescription(event.target.value)} placeholder={hi?'खतरे का विवरण लिखें':'Describe the hazard'}/></label>
      <div className="form-inline"><button autoFocus={wantsVoice} type="button" className="btn btn-outline" onClick={record}><Mic size={15}/>{hi?'बोलकर लिखें':'Voice input'}</button><select aria-label="Voice language" value={voiceLang} onChange={event=>setVoiceLang(event.target.value)}><option value="en-IN">English</option><option value="hi-IN">हिन्दी</option></select></div>
      {status&&<p role="status" className="warning-text">{status}</p>}
      <button className="btn btn-primary" type="submit" disabled={busy||sending}><Send size={16}/>{hi?'अभ्यास रिपोर्ट भेजें':'Submit practice hazard report'} · +50</button>
    </form>
  </dialog>;
}
