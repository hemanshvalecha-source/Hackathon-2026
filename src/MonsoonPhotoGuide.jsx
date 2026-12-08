import { useState } from 'react';
import { ArrowUpRight, CloudRain, Droplets, Waves } from 'lucide-react';
import { referencePhotos } from './reportPhotos';
import './photo-guide.css';

const stories = [
  {id:'gwari',type:'backflow',icon:Waves,position:'50% 54%',title:['Narmada at Gwarighat','ग्वारीघाट में नर्मदा'],caption:['Explore the riverside watch zone on the radar.','नदी तट की निगरानी वाला क्षेत्र रडार पर देखें।'],label:['Jabalpur landmark','जबलपुर का स्थल'],alt:'Boats on the Narmada beside the Gwarighat riverfront in Jabalpur'},
  {id:'wright',type:'road',icon:CloudRain,position:'50% 66%',title:['Flooded roads','जलभराव वाली सड़कें'],caption:['See where the demo marks waterlogging.','अभ्यास नक्शे में जलभराव वाले स्थान देखें।'],label:['Reference photo','संदर्भ फ़ोटो'],alt:'People and vehicles navigating a flooded street'},
  {id:'shakti',type:'drain',icon:Droplets,position:'50% 64%',title:['Street drains','सड़क की नालियाँ'],caption:['Inspect the Shakti Nagar drain scenario.','शक्ति नगर की नाली का अभ्यास देखें।'],label:['Reference photo','संदर्भ फ़ोटो'],alt:'Rainwater collecting by a roadside storm drain'}
];

function PhotoCard({story,hi,storm,inspect}) {
  const [unavailable,setUnavailable]=useState(false);
  const {icon:Icon,id,alt,position,type,title,caption,label}=story;
  const photo=referencePhotos[type];
  const lang=hi?1:0;
  return <article className="panel monsoon-photo-card">
    <button className="monsoon-photo-action" onClick={()=>inspect(id)}>
      <div className="monsoon-photo-frame">
        {storm||unavailable?<Icon className="monsoon-photo-fallback" size={35} aria-hidden="true"/>:
          <img src={photo.url} alt={alt} style={{objectPosition:position}} decoding="async" loading="lazy" onError={()=>setUnavailable(true)}/>}
        <span className="monsoon-photo-label">{label[lang]}</span>
      </div>
      <div className="monsoon-photo-copy"><div><h3>{title[lang]}</h3><p>{caption[lang]}</p></div><ArrowUpRight size={17} aria-hidden="true"/></div>
    </button>
    <div className="monsoon-photo-credit"><a href={photo.source} target="_blank" rel="noreferrer">{photo.credit}</a>{photo.license&&<> · <a href={photo.license} target="_blank" rel="noreferrer">CC BY-SA 4.0</a></>}</div>
  </article>;
}

export default function MonsoonPhotoGuide({hi,storm,inspect}) {
  return <section className="monsoon-photo-guide" aria-labelledby="photo-guide-heading">
    <h2 id="photo-guide-heading">{hi?'मानसून की तस्वीरें':'Monsoon in pictures'}</h2>
    <div className="monsoon-photo-grid">{stories.map(story=><PhotoCard key={story.id} {...{story,hi,storm,inspect}}/>)}</div>
  </section>;
}
