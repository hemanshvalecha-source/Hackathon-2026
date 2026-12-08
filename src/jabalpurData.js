export const center = [23.1686, 79.9339];
export const category = {
  drain: { name:'Open drain traps', hi:'खुली नालियाँ', color:'#fb6068', label:'Critical drain' },
  road: { name:'Flooded roads', hi:'जलभराव वाली सड़कें', color:'#f7af4e', label:'Waterlogging watch' },
  backflow: { name:'River backflow', hi:'नदी का उल्टा बहाव', color:'#c185f5', label:'Backflow watch' },
  pump: { name:'JMC pump fleet', hi:'जेएमसी पंप दल', color:'#54bbfa', label:'Suction pump' },
  shelter: { name:'Safe shelters', hi:'राहत शिविर', color:'#36dbab', label:'Relief camp' },
  school: { name:'School safe zones', hi:'स्कूल सुरक्षित क्षेत्र', color:'#d9dc8a', label:'School assembly zone' },
  hospital: { name:'Hospitals', hi:'अस्पताल', color:'#77e8da', label:'Hospital directory entry' },
  wire: { name:'Fallen wires', hi:'गिरे बिजली तार', color:'#ffad6a', label:'Fallen electric wire' },
  stagnant: { name:'Stagnant water', hi:'ठहरा हुआ पानी', color:'#b0d55d', label:'Stagnant water report' },
  custom: { name:'Inspection pin', hi:'निरीक्षण पिन', color:'#e6f4f2', label:'Citizen inspection' }
};

const locations = [
  ['madan','Madan Mahal Underpass','मदन महल अंडरपास','drain',23.1642,79.9157,76,'Madan Mahal','A. Tiwari'],
  ['shakti','Shakti Nagar Main Drain','शक्ति नगर मुख्य नाली','drain',23.149,79.9035,65,'Shakti Nagar','K. Patel'],
  ['wright','Wright Town Stadium Road','राइट टाउन स्टेडियम रोड','road',23.1632,79.9347,32,'Wright Town','N. Sahu'],
  ['adhartal','Adhartal Industrial Chowk','अधारताल औद्योगिक चौक','drain',23.2134,79.958,72,'Adhartal','S. Verma'],
  ['omti','Omti Nala Bridge','ओमती नाला पुल','road',23.1711,79.9517,38,'Omti','R. Jain'],
  ['gwari','Gwarighat Riverside','ग्वारीघाट नदी तट','backflow',23.1024,79.9238,45,'Gwarighat','P. Yadav'],
  ['tilwara','Tilwara Ghat','तिलवारा घाट','backflow',23.102,79.8616,25,'Tilwara','M. Singh'],
  ['civil','Civil Lines Relief Camp','सिविल लाइन्स राहत शिविर','shelter',23.1766,79.96,0,'Civil Lines','R. Jain'],
  ['vijay','Vijay Nagar Relief Camp','विजय नगर राहत शिविर','shelter',23.1884,79.9063,0,'Vijay Nagar','M. Singh'],
  ['pump1','JMC Pump Unit 01','जेएमसी पंप ०१','pump',23.1593,79.9214,0,'Madan Mahal','Team Alpha'],
  ['pump2','JMC Pump Unit 02','जेएमसी पंप ०२','pump',23.1837,79.94,0,'Omti','Team Bravo'],
  ['pump3','JMC Pump Unit 03','जेएमसी पंप ०३','pump',23.2052,79.9481,0,'Adhartal','Team Charlie'],
  ['school','Wright Town School Zone','राइट टाउन स्कूल क्षेत्र','school',23.1581,79.9412,0,'Wright Town','N. Sahu'],
  ['school2','Vijay Nagar School Zone','विजय नगर स्कूल क्षेत्र','school',23.195,79.899,0,'Vijay Nagar','M. Singh'],
  ['rani','Ranital Drain Crossing','रानीताल नाली क्रॉसिंग','drain',23.176,79.923,21,'Ranital','K. Patel'],
  ['garha','Garha Market Drain','गढ़ा बाज़ार नाली','drain',23.147,79.891,22,'Garha','M. Singh'],
  ['napier','Napier Town Drain','नेपियर टाउन नाली','drain',23.155,79.949,15,'Napier Town','A. Tiwari'],
  ['gohalpur','Gohalpur Drain','गोहलपुर नाली','drain',23.198,79.937,19,'Gohalpur','S. Verma'],
  ['kotwali','Kotwali Lane Drain','कोतवाली गली नाली','drain',23.181,79.948,17,'Kotwali','R. Jain'],
  ['rampur','Rampur Drain','रामपुर नाली','drain',23.139,79.929,23,'Rampur','P. Yadav'],
  ['polipathar','Polipathar Drain','पोलीपाथर नाली','drain',23.121,79.93,24,'Polipathar','P. Yadav'],
  ['sanjeevani','Sanjeevani Nagar Drain','संजीवनी नगर नाली','drain',23.162,79.883,18,'Sanjeevani Nagar','M. Singh'],
  ['khamaria','Khamaria Drain','खमरिया नाली','drain',23.196,79.993,16,'Khamaria','S. Verma'],
  ['russel','Russel Chowk Drain','रसल चौक नाली','drain',23.166,79.945,18,'Russel Chowk','N. Sahu'],
  ['bai','Bai Ka Bagicha Drain','बाई का बगीचा नाली','drain',23.188,79.966,14,'Bai Ka Bagicha','R. Jain'],
  ['pump4','JMC Pump Unit 04','जेएमसी पंप ०४','pump',23.146,79.906,0,'Garha','Er. A.K. Verma'],
  ['hospital','Netaji Subhash Chandra Bose Medical College','नेताजी सुभाष चंद्र बोस मेडिकल कॉलेज','hospital',23.1457,79.8775,0,'Garha','Unassigned'],
  ['standing','Ranjhi Standing Water Watch','रांझी ठहरा पानी निगरानी','stagnant',23.198,79.991,12,'Ranjhi','S. Verma']
];

export const localities=[
  ['Shakti Nagar',14,23.149,79.9035],['Madan Mahal',15,23.1642,79.9157],['Wright Town',28,23.1632,79.9347],
  ['Adhartal',39,23.2134,79.958],['Omti',32,23.1711,79.9517],['Ranjhi',69,23.198,79.991],
  ['Gwarighat',65,23.1024,79.9238],['Garha',2,23.147,79.891],['Civil Lines',33,23.1766,79.96],['Vijay Nagar',5,23.1884,79.9063]
].map(([name,wardNumber,lat,lng])=>({name,wardNumber,coords:[lat,lng]}));
const sampleHazards={madan:'Submerged open drain',shakti:'Uncovered drainage chamber',wright:'Clogged nala',adhartal:'Submerged manhole',omti:'Nala overflow'};
export const initialPins = locations.map(([id,name,hi,type,lat,lng,depth,ward,officer])=>({id,name,hi,type,coords:[lat,lng],depth,ward,officer:id==='shakti'?'Er. A.K. Verma':officer,wardNumber:localities.find(place=>place.name===ward)?.wardNumber,hazardLabel:sampleHazards[id]}));
export const demoAlerts = ['madan','wright','gwari'];
export const demoWaypoints = {
  station: {name:'Jabalpur Junction', coords:[23.1649,79.9508]},
  garha: {name:'Garha Market', coords:[23.151,79.896]},
  civil: {name:'Civil Lines Relief Camp', coords:[23.1766,79.96]},
  vijay: {name:'Vijay Nagar Relief Camp', coords:[23.1884,79.9063]}
};
export const routeGraph = {
  station: [['civil',2.1],['highEast',1.6],['low',2.8]], garha: [['highWest',1.8],['low',2.3]],
  civil: [['station',2.1],['highEast',1.3]], vijay: [['highWest',2.2],['highEast',4.9]],
  highEast: [['station',1.6],['civil',1.3],['vijay',4.9],['highWest',4.1]], highWest: [['highEast',4.1],['garha',1.8],['vijay',2.2]],
  low: [['station',2.8],['garha',2.3]]
};
export const routeNodes = {...demoWaypoints, highEast:{coords:[23.1815,79.944]},highWest:{coords:[23.176,79.911]},low:{coords:[23.1642,79.9157]}};
export const modules = [
  ['overview','Executive Overview','कार्यकारी अवलोकन'], ['radar','Live Jabalpur Radar','जबलपुर लाइव रडार'], ['simulator','Flood Simulator','बाढ़ सिमुलेटर'],
  ['router','Dry-Path Router','सूखा मार्ग खोजें'], ['board','Ward SLA Board','वार्ड जवाबदेही'], ['fleet','Pump Fleet & Shelters','पंप दल और राहत शिविर']
];

export function localState(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}

export function simulateRoute(start, end, risk) {
  const pending = new Set(Object.keys(routeGraph));
  const distances = { [start]: 0 };
  const previous = {};
  while (pending.size) {
    const current = [...pending].sort((a,b)=>(distances[a] ?? Infinity)-(distances[b] ?? Infinity))[0];
    pending.delete(current);
    if (distances[current] == null || current === end) break;
    for (const [next, length] of routeGraph[current]) {
      if (!pending.has(next) || (risk >= 55 && next === 'low')) continue;
      const distance = distances[current] + length;
      if (distance >= (distances[next] ?? Infinity)) continue;
      distances[next] = distance;
      previous[next] = current;
    }
  }
  if (distances[end] == null) return null;
  const stops = [end];
  while (stops[0] !== start) stops.unshift(previous[stops[0]]);
  return {distance: distances[end].toFixed(1), points: stops.map(id=>routeNodes[id].coords), bypass: !stops.includes('low')};
}

