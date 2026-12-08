import { useEffect, useRef, useState } from 'react';
import { Building2, UserRound, X, Zap } from 'lucide-react';

export const profiles={
  citizen:{name:'Rahul Sharma',details:'Shakti Nagar',role:'citizen'},
  officer:{name:'Er. A.K. Verma',details:'JMC Zone Officer',role:'officer'}
};

export default function AuthLoginModal({hi,current,initialRole,close,login,signOut}){
  const [tab,setTab]=useState(initialRole??current?.role??'citizen');
  const [error,setError]=useState('');
  const dialog=useRef(null);
  const localCitizen=tab==='citizen';
  const changeTab=role=>{setTab(role);setError('')};
  useEffect(()=>{dialog.current.showModal()},[]);
  function submit(event){
    event.preventDefault();
    const values=new FormData(event.currentTarget);
    const valid=localCitizen
      ?values.get('mobile').trim()==='0000000000'&&values.get('otp').trim()==='1234'
      :values.get('employee').trim().toUpperCase()==='JMC-DEMO-14'&&values.get('password')==='monsoon-demo';
    if(!valid){setError(hi?'दिए गए डेमो विवरण का उपयोग करें।':'Use the demo credentials shown below.');return;}
    login(tab);
  }
  return <dialog ref={dialog} className="report-dialog panel auth-dialog" aria-labelledby="login-title" onCancel={event=>{event.preventDefault();close()}} onClick={event=>{if(event.target===dialog.current)close()}}>
    <form key={tab} autoComplete="off" onSubmit={submit}>
      <button type="button" className="icon-btn close-drawer" aria-label="Close login" onClick={close}><X size={18}/></button>
      <div className="module-icon">{localCitizen?<UserRound size={23}/>:<Building2 size={23}/>}</div>
      <h2 id="login-title">{hi?'लॉगिन / भूमिका बदलें':'Login / Switch Role'}</h2>
      <p>{hi?'ये अभ्यास प्रोफ़ाइल हैं। केवल नीचे दिए डेमो विवरण भरें।':'Choose a practice profile and use the sample credentials below.'}</p>
      <div className="segmented auth-tabs" aria-label="Login role"><button type="button" aria-pressed={localCitizen} onClick={()=>changeTab('citizen')}>{hi?'नागरिक लॉगिन':'Citizen Login'}</button><button type="button" aria-pressed={!localCitizen} onClick={()=>changeTab('officer')}>{hi?'अधिकारी लॉगिन':'JMC Officer Login'}</button></div>
      {localCitizen?<><label>{hi?'डेमो मोबाइल नंबर':'Demo mobile number'}<input name="mobile" placeholder="0000000000" inputMode="numeric" maxLength="10" required/></label><label>{hi?'चार अंकों का डेमो OTP':'4-digit demo OTP'}<input name="otp" placeholder="1234" inputMode="numeric" maxLength="4" required/></label></>:<>
      <label>{hi?'डेमो कर्मचारी ID':'Demo municipal employee ID'}<input name="employee" placeholder="JMC-DEMO-14" required/></label>
      <label>{hi?'विभाग':'Department'}<select name="department"><option>JMC Flood Control</option><option>Smart City Command</option></select></label>
      <label>{hi?'डेमो पासवर्ड':'Demo password'}<input name="password" type="password" placeholder="monsoon-demo" autoComplete="new-password" required/></label></>}
      {error&&<p role="alert" className="warning-text">{error}</p>}
      <button className="btn btn-outline" type="submit">{hi?'डेमो विवरण से लॉगिन करें':'Sign in with sample credentials'}</button>
      <button className="btn btn-primary" type="button" onClick={()=>login(tab)}><Zap size={16}/>{hi?'तुरंत डेमो लॉगिन':'Instant Demo Login'} · {profiles[tab].name}</button>
      {current&&<button className="btn btn-outline" type="button" onClick={signOut}>{hi?'डेमो लॉगआउट':'Sign out of demo'}</button>}
    </form>
  </dialog>;
}
