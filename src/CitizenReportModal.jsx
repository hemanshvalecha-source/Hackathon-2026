import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Camera, Mic, Send, X } from 'lucide-react';
export default function CitizenReportModal({hi,wantsVoice,close,send,pin}) {
  const dialog=useRef(null), speech=useRef(null);
  const [description,setDescription]=useState(''),[status,setStatus]=useState(''),[image,setImage]=useState('');
  useEffect(()=>{
    const element=dialog.current;
    element.showModal();
    return ()=>{speech.current?.abort();element.close()};
  },[]);
  useEffect(()=>()=>{if(image) URL.revokeObjectURL(image)},[image]);
  function record() {
    const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
    if (!Speech) {setStatus(hi?'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है।':'Voice input is unavailable here. You can type your report.');return;}
    if(speech.current) {speech.current.stop();return;}
    const recognition=new Speech();
    recognition.lang=hi?'hi-IN':'en-IN';
    recognition.onresult=e=>setDescription(value=>[value,e.results[0][0].transcript].filter(Boolean).join(' '));
    recognition.onerror=()=>setStatus(hi?'आवाज़ नहीं मिली। रिपोर्ट लिख सकते हैं।':'Voice input was unavailable. You can type your report.');
    recognition.onend=()=>{speech.current=null;setStatus(value=>value.includes('…')?'':value)};
    try {recognition.start();speech.current=recognition;setStatus(hi?'सुन रहे हैं…':'Listening…');} catch {setStatus(hi?'माइक्रोफ़ोन उपलब्ध नहीं है।':'Microphone is unavailable.');}
  }
  return <dialog className="report-dialog panel" ref={dialog} onCancel={event=>{event.preventDefault();close()}} onClick={e=>{if(e.target===dialog.current)close()}} aria-labelledby="report-title">
    <form onSubmit={event=>{event.preventDefault();const data=new FormData(event.currentTarget);const location=String(data.get('location')).trim();if(!location||!description.trim()){setStatus(hi?'स्थान और विवरण भरें।':'Enter a location and description.');return;}send({location,description:description.trim(),type:data.get('type'),coords:pin?.coords,photo: data.get('image')?.name||null});}}>
    <button type="button" className="icon-btn close-drawer" onClick={close} aria-label="Close report"><X size={19}/></button>
    <div className="module-icon"><AlertTriangle size={22}/></div><h2 id="report-title">{hi?'खतरे की रिपोर्ट करें':'Report a hazard'}</h2><p>{hi?'अभ्यास रिपोर्ट अपने डिवाइस पर दर्ज करें।':'Log a practice report on this device.'}</p>
    {!pin&&<p>{hi?'बिना पिन की रिपोर्ट शहर के केंद्र पर दिखाई जाती है।':'An unmatched location is shown at the city center. To mark a precise location, drop an inspection pin first.'}</p>}
    <label>{hi?'खतरे का प्रकार':'Hazard type'}<select name="type"><option value="drain">{hi?'खुली नाली':'Open drain'}</option><option value="road">{hi?'जलभराव':'Waterlogging'}</option><option value="backflow">{hi?'नदी का उल्टा बहाव':'Backflow'}</option></select></label>
    <label>{hi?'स्थान':'Location'}<input required name="location" maxLength="100" defaultValue={pin?.name||''} placeholder={hi?'इलाका या पहचान':'Area or landmark'}/></label>
    <label>{hi?'विवरण':'What did you see?'}<textarea required rows="3" maxLength="500" value={description} onChange={e=>setDescription(e.target.value)} placeholder={hi?'खतरे का विवरण लिखें':'Describe the hazard'}/></label>
    <div className="report-tools"><button autoFocus={wantsVoice} type="button" className="btn btn-outline" onClick={record}><Mic size={14}/>{hi?'बोलकर लिखें':'Voice input'}</button><label className="btn btn-outline photo-upload"><Camera size={14}/>{hi?'फ़ोटो देखें':'Preview photo'}<input name="image" aria-label="Preview photo" type="file" accept="image/*" onChange={e=>setImage(e.target.files[0]?URL.createObjectURL(e.target.files[0]):'')}/></label></div>
    {image&&<img className="report-photo" src={image} alt={hi?'रिपोर्ट फ़ोटो':'Report photo preview'}/>}
    {status&&<p role="status" className="warning-text">{status}</p>}
    <button className="btn btn-primary" type="submit"><Send size={15}/>{hi?'अभ्यास रिपोर्ट सहेजें':'Save practice report'}</button>
    </form>
  </dialog>;
}
