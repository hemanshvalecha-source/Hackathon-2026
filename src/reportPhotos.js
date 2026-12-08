import { useEffect, useState } from 'react';

export const referencePhotos={
  drain:{url:'/reference-drain.jpg',credit:'Matthew Larsen / Unsplash · Wellington, New Zealand',source:'https://unsplash.com/photos/storm-drain-on-wet-residential-street-Qvu7hcIpRRY'},
  road:{url:'/reference-flood.jpg',credit:'Dibakar Roy / Unsplash · Reference image',source:'https://unsplash.com/photos/a-street-flooded-with-water-and-people-walking-in-it-Wo3JyKy_Ne8'},
  backflow:{url:'/gwarighat.jpg',credit:'Rattna16 / Wikimedia Commons',source:'https://commons.wikimedia.org/wiki/File:Gwarighat.jpg',license:'https://creativecommons.org/licenses/by-sa/4.0/'}
};

function photoStore(mode,operation) {
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('varshakavach-evidence',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('photos');
    request.onerror=()=>reject(request.error);
    request.onsuccess=()=>{
      const db=request.result;
      const transaction=db.transaction('photos',mode);
      const result=operation(transaction.objectStore('photos'));
      transaction.oncomplete=()=>{db.close();resolve(result.result)};
      transaction.onabort=transaction.onerror=()=>{db.close();reject(transaction.error)};
    };
  });
}
export function savePhoto(id,blob){return photoStore('readwrite',store=>store.put(blob,id))}
export function useReportPhoto(id) {
  const [state,setState]=useState(null);
  useEffect(()=>{
    if(!id)return;
    let active=true, url;
    photoStore('readonly',store=>store.get(id)).then(blob=>{
      if(active&&blob){url=URL.createObjectURL(blob);setState({id,url})}
    }).catch(()=>{});
    return ()=>{active=false;if(url)URL.revokeObjectURL(url)};
  },[id]);
  return state?.id===id?(state?.url??''):'';
}

export async function inspectImage(file, coords, storedHashes) {
  if(!file.type.startsWith('image/')) throw new Error('Choose an image file.');
  if(file.size>20*1024*1024) throw new Error('Choose an image smaller than 20 MB.');
  const bytes=await file.arrayBuffer();
  const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(byte=>byte.toString(16).padStart(2,'0')).join('');
  const preview=URL.createObjectURL(file);
  try {
    const image=new Image();
    image.src=preview;
    await image.decode();
    if(!image.naturalWidth||!image.naturalHeight) throw new Error('This image cannot be opened.');
    return {hash,width:image.naturalWidth,height:image.naturalHeight,duplicate:storedHashes.includes(hash),locationSet:Boolean(coords)};
  } finally {URL.revokeObjectURL(preview)}
}
