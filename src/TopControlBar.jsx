import { LogIn, Zap, Menu, Moon, Sun } from 'lucide-react';
import { Brand } from './SidebarNav';
import TopMixSearchBar from './TopMixSearchBar';
export default function TopControlBar({hi,setHi,citizen,light,setLight,storm,setStorm,menu,menuOpen,openLogin,profile,search,home}) {
  return <header className="topbar mix-topbar">
    <button className="icon-btn menu-trigger" onClick={menu} aria-label="Open navigation" aria-expanded={menuOpen} aria-controls="workspace-navigation"><Menu size={21}/></button>
    {citizen&&<button className="citizen-brand" onClick={home} aria-label="Citizen home"><Brand/></button>}
    <TopMixSearchBar {...search} hi={hi}/>
    <div className="top-controls">{profile&&<span className="profile-label">{profile.name}</span>}
    <button className="icon-btn lang" onClick={()=>setHi(!hi)} aria-label="Change language" aria-pressed={hi}>अ / A</button>
    {!citizen&&<button className="icon-btn" onClick={()=>setLight(!light)} aria-label="Toggle light mode" aria-pressed={light}>{light?<Moon size={16}/>:<Sun size={17}/>}</button>}
    <button className={'btn storm-btn '+(storm?'on':'')} onClick={()=>setStorm(!storm)} aria-pressed={storm}><Zap size={14}/><span>{hi?'लो-डेटा':'Storm Mode'}</span></button>
    <button className="btn btn-primary login-trigger" onClick={()=>openLogin()}><LogIn size={15}/>{hi?'लॉगिन / भूमिका':'Login / Switch Role'}</button></div>
  </header>;
}
