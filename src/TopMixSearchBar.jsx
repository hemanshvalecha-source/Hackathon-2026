import { useEffect, useId, useState } from 'react';
import { Search, MapPin, TriangleAlert, Truck, UserRound, X } from 'lucide-react';
import { category } from './jabalpurData';

const groups=[
  ['places','Localities & wards','इलाके और वार्ड',MapPin],
  ['hazards','Active hazards','सक्रिय खतरे',TriangleAlert],
  ['assets','JMC pumps & shelters','पंप और राहत शिविर',Truck],
  ['officers','Assigned officers','वार्ड अधिकारी',UserRound]
];
const assets=new Set(['shelter','school','hospital','pump']);
const normalize=value=>value.toLocaleLowerCase().replace(/[#.,]/g,' ').replace(/\s+/g,' ').trim();
export function mixResults(pins,query){
  const terms=normalize(query).split(' ').filter(Boolean);
  if(!terms.length)return [];
  const match=(...fields)=>{const combined=normalize(fields.filter(Boolean).join(' '));return terms.every(term=>combined.includes(term))};
  return pins.flatMap(pin=>{
    const entries=[];
    if(match(pin.ward,pin.wardNumber&&'ward '+pin.wardNumber)&&pin.ward)entries.push({group:'places',pin,title:pin.ward});
    if(!assets.has(pin.type)&&match(pin.name,pin.hi,pin.description,category[pin.type]?.label,pin.hazardLabel,pin.ward))entries.push({group:'hazards',pin,title:pin.hazardLabel||pin.name});
    if(assets.has(pin.type)&&match(pin.name,pin.hi,pin.ward,pin.id,pin.id.startsWith('pump')?'pump '+pin.id.slice(4).padStart(2,'0'):'',category[pin.type]?.label))entries.push({group:'assets',pin,title:pin.name});
    if(pin.officer&&pin.officer!=='Unassigned'&&match(pin.officer))entries.push({group:'officers',pin,title:pin.officer});
    return entries;
  });
}

export default function TopMixSearchBar({hi,query,setQuery,results,choose}){
  const [open,setOpen]=useState(false),[cursor,setCursor]=useState(-1);
  const listId=useId();
  const sections=groups.map(([id,en,hindi,Icon])=>({id,label:hi?hindi:en,Icon,entries:results.filter(item=>item.group===id).slice(0,4)}));
  const options=sections.flatMap(section=>section.entries);
  const visible=Boolean(open&&query.trim());
  useEffect(()=>setCursor(-1),[query]);
  function select(item){if(item){setOpen(false);choose(item.pin.id)}}
  return <div className="mix-search" onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setOpen(false)}}>
    <Search size={17} aria-hidden="true"/>
    <input role="combobox" aria-label={hi?'जबलपुर में खोजें':'Search Jabalpur'} aria-expanded={visible} aria-controls={listId} aria-autocomplete="list" aria-activedescendant={visible&&cursor>=0?listId+'-'+cursor:undefined} value={query}
    placeholder={hi?'इलाके, नालियाँ, वार्ड, शिविर या पंप खोजें…':'Search Jabalpur localities, drains, wards, shelters, or pump IDs…'} onFocus={()=>setOpen(true)} onChange={event=>{setQuery(event.target.value);setOpen(true)}}
    onKeyDown={event=>{
      if(event.key==='Escape'){setOpen(false);return}
      if(event.key==='Enter'&&visible){event.preventDefault();select(options[Math.max(0,cursor)]);return}
      if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();setOpen(true);setCursor(old=>Math.max(0,Math.min(options.length-1,old+(event.key==='ArrowDown'?1:-1))))}
    }}/>
    {query&&<button className="icon-btn" aria-label="Clear search" onClick={()=>{setQuery('');setOpen(false)}}><X size={15}/></button>}
    {visible&&<div className="mix-results panel" id={listId} role="listbox" aria-label="Matching locations">
      {!options.length&&<p role="status">{hi?'कोई परिणाम नहीं मिला।':'No matching locations or assets.'}</p>}
      {sections.filter(section=>section.entries.length>0).map(({id,label,Icon,entries})=><div key={id} role="group" aria-label={label}><h3><Icon size={14}/>{label}</h3>{entries.map(item=><button key={item.pin.id} role="option" id={listId+'-'+options.indexOf(item)} aria-selected={options[cursor]===item} tabIndex={-1} onMouseDown={event=>event.preventDefault()} onClick={()=>select(item)}><strong>{item.title}</strong><span>{item.pin.name===item.title?item.pin.ward:item.pin.name}</span></button>)}</div>)}
    </div>}
  </div>;
}
